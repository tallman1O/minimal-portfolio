import { ASSETS_URL } from "@/lib/url";

export const TECH_STACK_MAP: Record<string, string> = {
    JavaScript: `${ASSETS_URL}/icons/tech-stack/javascript.svg`,
    TypeScript: `${ASSETS_URL}/icons/tech-stack/typescript.svg`,
    "Next.js": `${ASSETS_URL}/icons/tech-stack/nextjs.svg`,
    React: `${ASSETS_URL}/icons/tech-stack/react.svg`,
    "Tailwind CSS": `${ASSETS_URL}/icons/tech-stack/tailwindcss.svg`,
    Zustand: `${ASSETS_URL}/icons/tech-stack/zustand.svg`,
    Tanstack: `${ASSETS_URL}/icons/tech-stack/tanstack.svg`,
    Motion: `${ASSETS_URL}/icons/tech-stack/motion.svg`,
    Storybook: `${ASSETS_URL}/icons/tech-stack/storybook.svg`,
    Redux: `${ASSETS_URL}/icons/tech-stack/redux.svg`,
    Expo: `${ASSETS_URL}/icons/tech-stack/expo.png`,
    Node: `${ASSETS_URL}/icons/tech-stack/nodejs.svg`,
    Bun: `${ASSETS_URL}/icons/tech-stack/bun.svg`,
    // Go: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    Python: `${ASSETS_URL}/icons/tech-stack/python.svg`,
    Django: `${ASSETS_URL}/icons/tech-stack/django.svg`,
    MongoDB: `${ASSETS_URL}/icons/tech-stack/mongodb.svg`,
    PostgreSQL: `${ASSETS_URL}/icons/tech-stack/postgresql.svg`,
    Redis: `${ASSETS_URL}/icons/tech-stack/redis.svg`,
    Docker: `${ASSETS_URL}/icons/tech-stack/docker.svg`,
    Vercel: `${ASSETS_URL}/icons/tech-stack/vercel.svg`,
    Gitlab: `${ASSETS_URL}/icons/tech-stack/gitlab.svg`,
    Figma: `${ASSETS_URL}/icons/tech-stack/figma.svg`,
    Jira: `${ASSETS_URL}/icons/tech-stack/jira.svg`,
    Claude: `${ASSETS_URL}/icons/tech-stack/claude.svg`
  };


/** Logos drawn in plain white: they need inverting to show on a light background. */
export const WHITE_LOGOS = new Set(["Motion", "Vercel", "Jira"]);
