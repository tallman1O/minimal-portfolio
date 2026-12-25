/** Width in px of one column of settled snow. */
const COLUMN = 3;
/** Snow overlaps the edge it rests on by this much, so no gap shows through. */
const OVERLAP = 2;
/** Room above the deepest snow, for the outline and antialiasing. */
const HEADROOM = 4;

const SETTLED_AT_START = 0.3;
const SETTLE_SECONDS = 40;

type Rect = { left: number; right: number; top: number };

/** Layered sines: smooth, repeatable hills that differ per seed. */
function hills(x: number, seed: number) {
  const n =
    Math.sin(x * 0.021 + seed) * 0.5 +
    Math.sin(x * 0.053 + seed * 2.3) * 0.3 +
    Math.sin(x * 0.117 + seed * 4.1) * 0.2;
  return 0.68 + n * 0.32;
}

/** Snow resting on the top edge of one element. */
export class Drift {
  visible = false;
  private width = 0;
  private bumps = new Float32Array(0);
  private lastProgress = -1;
  private dirty = true;
  private rect: Rect = { left: 0, right: 0, top: 0 };

  constructor(
    private canvas: HTMLCanvasElement,
    private depth: number,
    private radius: number,
    private seed: number,
  ) {}

  resize(width: number) {
    if (width <= 0 || width === this.width) return;
    this.width = width;
    const columns = Math.ceil(width / COLUMN) + 1;
    if (columns !== this.bumps.length) {
      const next = new Float32Array(columns);
      next.set(this.bumps.subarray(0, columns));
      this.bumps = next;
    }
    // Follow rounded corners down only as far as snow would actually cling
    const height = Math.ceil(this.depth + HEADROOM + this.cornerRadius() + OVERLAP);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.canvas.style.height = `${height}px`;
    this.canvas.style.top = `${-(this.depth + HEADROOM)}px`;
    this.canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.dirty = true;
  }

  restyle() {
    this.dirty = true;
  }

  /** Read the position once per frame, before anything is drawn. */
  measure() {
    const { left, right, top } = this.canvas.getBoundingClientRect();
    this.rect = { left, right, top: top + this.depth + HEADROOM };
  }

  /** Whether a flake that moved from `fromY` to `toY` landed here. */
  catches(x: number, fromY: number, toY: number) {
    const { left, right, top } = this.rect;
    if (x < left || x > right) return false;
    const local = x - left;
    if (this.cling(local) < 0.3) return false;
    const surface = top + this.drop(local) - this.heightAt(local);
    if (fromY > surface || toY < surface) return false;
    this.addBump(local);
    return true;
  }

  draw(elapsed: number, colors: { snow: string; shade: string; line: string }) {
    const progress =
      SETTLED_AT_START +
      (1 - SETTLED_AT_START) * (1 - Math.exp(-elapsed / SETTLE_SECONDS));
    if (progress - this.lastProgress > 0.004) this.dirty = true;
    if (!this.dirty || this.width === 0) return;
    this.lastProgress = progress;
    this.dirty = false;

    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const ground = this.depth + HEADROOM;
    ctx.clearRect(0, 0, this.width, ground + this.cornerRadius() + OVERLAP);

    const top: [number, number][] = [];
    const bottom: [number, number][] = [];
    for (let i = 0; i < this.bumps.length; i++) {
      const x = Math.min(i * COLUMN, this.width);
      const height = this.heightAt(x);
      if (height < 0.4) continue;
      const edge = ground + this.drop(x);
      top.push([x, edge - height]);
      // The overlap thins with the snow, so the ends come to a point
      bottom.push([x, edge + Math.min(OVERLAP, height * 0.4)]);
    }
    if (top.length < 3) return;

    // Only the last few pixels fall into shade, however deep the snow is
    const fill = ctx.createLinearGradient(0, ground - 4, 0, ground + OVERLAP);
    fill.addColorStop(0, colors.snow);
    fill.addColorStop(1, colors.shade);

    ctx.beginPath();
    ctx.moveTo(bottom[0][0], bottom[0][1]);
    for (const [x, y] of top) ctx.lineTo(x, y);
    for (let i = bottom.length - 1; i >= 0; i--) ctx.lineTo(...bottom[i]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    // A faint rim keeps white snow readable against a pale page
    ctx.beginPath();
    ctx.moveTo(bottom[0][0], bottom[0][1]);
    for (const [x, y] of top) ctx.lineTo(x, y);
    ctx.lineTo(...bottom[bottom.length - 1]);
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 0.75;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  private cornerRadius() {
    return Math.min(this.radius, this.width / 2);
  }

  /** How far into a rounded corner x is: 0 on the flat, 1 at the very edge. */
  private cornerDepth(x: number) {
    const r = this.cornerRadius();
    if (r === 0) return 0;
    const fromEdge = Math.min(x, this.width - x);
    return fromEdge >= r ? 0 : 1 - fromEdge / r;
  }

  /** How far the edge has curved down at x. */
  private drop(x: number) {
    const u = this.cornerDepth(x);
    return this.cornerRadius() * (1 - Math.sqrt(1 - u * u));
  }

  /** 1 where snow sits flat, falling to 0 where the edge gets too steep. */
  private cling(x: number) {
    const u = this.cornerDepth(x);
    const slope = Math.max(0, (Math.sqrt(1 - u * u) - 0.45) / 0.55);
    const ends = Math.min(1, Math.min(x, this.width - x) / 10);
    return Math.sqrt(slope) * Math.sqrt(Math.max(0, ends));
  }

  private heightAt(x: number) {
    const bump = this.bumps[Math.round(x / COLUMN)] ?? 0;
    const settled = hills(x, this.seed) * Math.max(this.lastProgress, SETTLED_AT_START);
    return Math.min(1, settled + bump) * this.depth * this.cling(x);
  }

  /** A landed flake leaves a small mound that spreads across its neighbours. */
  private addBump(x: number) {
    const center = Math.round(x / COLUMN);
    for (let i = -3; i <= 3; i++) {
      const at = center + i;
      if (at < 0 || at >= this.bumps.length) continue;
      const added = 0.05 * Math.exp((-i * i) / 3);
      this.bumps[at] = Math.min(0.22, this.bumps[at] + added);
    }
    this.dirty = true;
  }
}

/** Every drift on the page. The snowfall loop draws whichever are on screen. */
export const drifts = new Set<Drift>();
