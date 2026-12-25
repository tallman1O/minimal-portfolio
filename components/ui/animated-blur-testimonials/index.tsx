"use client";

import { SnowLedge } from "@/features/snow";
import { cn } from "@/lib/utils";
import { IconBrandLinkedin } from "@tabler/icons-react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  MotionProps,
} from "motion/react";
import React, { useEffect, useState } from "react";
import { TbArrowNarrowLeft, TbArrowNarrowRight } from "react-icons/tb";
import useMeasure from "react-use-measure";

const ani: MotionProps = {
  variants: {
    initial: (c: number) => ({
      transform: `translateX(${20 * c}px)`,
      filter: "blur(4px)",
      opacity: 0,
    }),
    animate: () => ({
      transform: "translateX(0px)",
      filter: "blur(0px)",
      opacity: 1,
    }),
    exit: (c: number) => ({
      transform: `translateX(${-20 * c}px)`,
      filter: "blur(4px)",
      opacity: 0,
    }),
  },
  initial: "initial",
  animate: "animate",
  exit: "exit",
};

export interface TestimonialInterface {
  message: React.ReactNode;
  designation?: string;
  social_media_icon?: React.ReactNode;
  avatar: { src?: string; fallback?: string };
  name: string;

}

interface Props {
  data: TestimonialInterface[];
  light?: boolean;
  delayDuration?: number;
  _duration?: number; //
}

function AnimatedBlurTestimonials({
  data,
  delayDuration = 8,
  _duration = 0.4,
}: Props) {
  const [count, setCount] = useState(0);
  const [dir, setDir] = useState(1);
  const currentTestimonial = data[count];

  const hasMultiple = data.length > 1;

  const [ref, bounds] = useMeasure();

  useEffect(() => {
    if (data.length < 2) return;
    const int = setInterval(() => {
      setCount((count) => (count + 1) % data.length);
      setDir(1);
    }, delayDuration * 1000);
    return () => clearInterval(int);
  }, [count, data.length, delayDuration]);

  return (
    <MotionConfig
      transition={{ type: "spring", duration: _duration, bounce: 0 }}
    >
      <div className="grid gap-4 select-none">
        <div className="mb-2 flex -space-x-2">
          {data.map((i, idx) => (
            <motion.button
              type="button"
              className="focus-ring rounded-full"
              onClick={() => setCount(idx)}
              key={idx}
              initial={false}
              animate={{
                scale: hasMultiple && idx === count ? 1.3 : 1,
                zIndex: idx === count ? 1 : 0,
              }}
              aria-label={`Select testimonial ${idx + 1}`}
            >
              <Avatar src={i.avatar.src} fallback={i.avatar.fallback} />
            </motion.button>
          ))}
        </div>

        <div className="relative">
          <SnowLedge depth={16} radius={14} />
          <motion.div
            initial={false}
            animate={{ height: bounds.height ? bounds.height : "auto" }}
            className={cn(
              "border border-border bg-card shadow-card",
              "relative z-10 overflow-hidden rounded-xl",
            )}
          >
            
            <div ref={ref} className="h-fit p-5">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  {...ani}
                  custom={dir}
                  key={count}
                  className="grid gap-4"
                  aria-live="polite"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {currentTestimonial.name}
                      </h3>
                      {currentTestimonial.designation ? (
                        <p className="text-sm text-muted-foreground">
                          {currentTestimonial.designation}
                        </p>
                      ) : null}
                    </div>
                    <IconBrandLinkedin
                      className="size-6 shrink-0 text-[#0a66c2] dark:text-[#5aa2ee]"
                      role="img"
                      aria-label="From LinkedIn"
                    />
                  </div>

                  <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                    {typeof currentTestimonial.message === "string"
                      ? currentTestimonial.message
                          .split("\n")
                          .filter(Boolean)
                          .map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                      : currentTestimonial.message}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Nothing to page through with a single testimonial */}
        {hasMultiple ? (
          <div className="grid grid-cols-[60%_1fr] px-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: data.length }).map((_, i) => (
                <motion.button
                  key={`progress-${i}`}
                  role="button"
                  onClick={() => setCount(i)}
                  initial={{ width: i === count ? 64 : 18 }}
                  animate={{ width: i === count ? 64 : 18 }}
                  className={cn(
                    "bg-d-fg/10 h-[6px] cursor-pointer overflow-hidden rounded-xl",
                  )}
                >
                  {count === i && (
                    <motion.div
                      className="bg-d-fg/40 float-right h-full rounded-xl"
                      transition={{ duration: delayDuration }}
                      initial={{ width: "100%" }}
                      animate={{ width: ["100%", "0%"] }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
            <div className="text-d-fg/60 flex justify-end gap-2">
              <button
                onClick={() => {
                  setCount((count) => (count - 1 + data.length) % data.length);
                  setDir(-1);
                }}
                className="hover:bg-d-fg/5 flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors active:scale-[0.95]"
                aria-label="Previous testimonial"
              >
                <TbArrowNarrowLeft size={24} />
              </button>
              <button
                onClick={() => {
                  setCount((count) => (count + 1) % data.length);
                  setDir(1);
                }}
                className="hover:bg-d-fg/5 flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors active:scale-[0.95]"
                aria-label="Next testimonial"
              >
                <TbArrowNarrowRight size={24} />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </MotionConfig>
  );
}

export default AnimatedBlurTestimonials;

interface AProps {
  src?: string;
  fallback?: string;
}
function Avatar({ src, fallback }: AProps) {
  return (
    <div className="ring-d-bg relative flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white/10 ring-2 backdrop-blur-xl">
      {src ? (
        //eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          draggable={false}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        fallback
      )}
    </div>
  );
}
