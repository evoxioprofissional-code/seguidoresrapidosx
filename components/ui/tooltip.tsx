"use client";

import * as React from "react";
import * as RTooltip from "@radix-ui/react-tooltip";

export function Tooltip({
  content,
  children,
  side = "top",
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
}) {
  return (
    <RTooltip.Provider delayDuration={200}>
      <RTooltip.Root>
        <RTooltip.Trigger asChild>{children}</RTooltip.Trigger>
        <RTooltip.Portal>
          <RTooltip.Content
            side={side}
            sideOffset={6}
            className="z-50 max-w-xs rounded-lg bg-navy-950 px-2.5 py-1.5 text-xs font-medium text-white shadow-pop data-[state=delayed-open]:animate-[fade-up_0.16s_ease]"
          >
            {content}
            <RTooltip.Arrow className="fill-navy-950" />
          </RTooltip.Content>
        </RTooltip.Portal>
      </RTooltip.Root>
    </RTooltip.Provider>
  );
}
