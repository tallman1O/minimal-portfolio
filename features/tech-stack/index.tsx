import Image from "next/image";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/common/tooltip";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "@/components/ui/panel";
import { TECH_STACK_MAP, WHITE_LOGOS } from "@/lib/config";
import { cn } from "@/lib/utils";


export function TechStack() {
  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>Tech Stack.</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ul className="flex flex-wrap gap-4 select-none">
          {Object.entries(TECH_STACK_MAP).map(([key, value], index) => {
            return (
              <li key={index} className="flex">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <div className="transition-transform duration-300 ease-out-soft hover:-translate-y-0.5">
                        <Image
                          src={value}
                          alt={`${key} icon`}
                          className={cn(
                            "size-10 object-contain",
                            WHITE_LOGOS.has(key) && "invert dark:invert-0",
                          )}
                          width={40}
                          height={40}
                          unoptimized
                        />
                      </div>
                    }
                  />
                  <TooltipContent>
                    <p>{key}</p>
                  </TooltipContent>
                </Tooltip>
              </li>
            );
          })}
        </ul>
      </PanelContent>
    </Panel>
  );
}
