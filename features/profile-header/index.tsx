import Image from "next/image"

import { SnowLedge } from "@/features/snow"
import { USER } from "@/data/user"

export function ProfileHeader() {
    return (
        <div className="flex screen-line-after border-x border-edge items-end">
            {/* Left column — avatar */}
            <div className="border-r border-edge shrink-0 flex items-end p-1">
                <div className="relative size-30 sm:size-36 p-2">
                    <SnowLedge depth={13} radius={72} />
                    <Image
                        src={USER.avatar}
                        alt="Profile Picture"
                        fill
                        sizes="(max-width: 640px) 120px, 144px"
                        fetchPriority="high"
                        className="rounded-full ring-1 ring-border ring-offset-2 ring-offset-background select-none object-cover"
                    />
                </div>
            </div>

            {/* Right column — name + role (flex-1 so border-t spans full width) */}
            <div className="flex flex-1 min-w-0 flex-col py-2 justify-start border-t border-edge">
                <h1 className="ml-4 text-3xl font-medium tracking-tighter text-foreground">
                    {USER.displayName}
                </h1>
                <div className="w-full border-t border-edge px-4 pt-3">
                  <p className="flex flex-wrap items-center gap-x-0 gap-y-1 text-xs leading-relaxed text-muted-foreground">
                    {USER.morphingText.map((label, index) => (
                      <span key={label} className="inline-flex items-center">
                        <span>{label}</span>
                        {/* Trails its label so a wrapped line never starts with a separator */}
                        {index < USER.morphingText.length - 1 ? (
                          <span
                            className="mx-2 select-none text-muted-foreground/60"
                            aria-hidden
                          >
                            ⌗
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </p>
                </div>
            </div>
        </div>
    )
}

export default ProfileHeader