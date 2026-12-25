import { ThemeProvider } from "@/components/ui/theme-provider";
import { TooltipProvider } from "@/components/ui/common/tooltip";
import dynamic from "next/dynamic";
import { MotionConfig } from "motion/react";
import React from "react";

const ScrollToTop = dynamic(() =>
    import("@/components/ui/scroll-to-top").then((mod) => mod.ScrollToTop),
  );

const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      <TooltipProvider>
        <MotionConfig reducedMotion="user">
          <main className="flex-1">
            {children}
            <ScrollToTop />
          </main>
        </MotionConfig>
      </TooltipProvider>
    </ThemeProvider>
  );
};

export default Provider;
