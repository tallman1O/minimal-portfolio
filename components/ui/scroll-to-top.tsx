"use client";

import { ArrowUpIcon } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/common/button";
import { cn } from "@/lib/utils";
import { useWebHaptics } from "web-haptics/react";

export function ScrollToTop({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { trigger } = useWebHaptics();
  const { scrollY } = useScroll();

  const [visible, setVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");

  useMotionValueEvent(scrollY, "change", (latestValue) => {
    setVisible(latestValue >= 400);

    const prev = scrollY.getPrevious() ?? 0;
    const diff = latestValue - prev;
    setScrollDirection(diff > 0 ? "down" : "up");
  });

  const handleOnClick = () => {
    trigger([{ duration: 25 }], { intensity: 0.7 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button
      data-visible={visible}
      tabIndex={visible ? undefined : -1}
      aria-hidden={!visible}
      data-scroll-direction={scrollDirection}
      className={cn(
        "[--bottom:5.25rem] sm:[--bottom:1.25rem] lg:[--bottom:2rem]",
        "fixed right-4 bottom-[calc(var(--bottom,1rem)+env(safe-area-inset-bottom,0px))] z-50 lg:right-8",
        "rounded-full border border-border bg-background/80 text-muted-foreground shadow-float backdrop-blur-xl hover:bg-secondary hover:text-foreground",
        "transition-[background-color,color,opacity,scale] duration-300 data-[scroll-direction=down]:opacity-30 data-[scroll-direction=up]:opacity-100 data-[visible=false]:pointer-events-none data-[visible=false]:opacity-0!",
        "data-[scroll-direction=down]:hover:opacity-100",
        className,
      )}
      variant="secondary"
      size="icon-lg"
      onClick={handleOnClick}
      {...props}
    >
      <ArrowUpIcon className="size-5" />
      <span className="sr-only">Scroll to top</span>
    </Button>
  );
}
