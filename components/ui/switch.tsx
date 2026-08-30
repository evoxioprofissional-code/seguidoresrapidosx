"use client";

import * as React from "react";
import * as RSwitch from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export function Switch({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RSwitch.Root>) {
  return (
    <RSwitch.Root
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors",
        "bg-ink-900/15 data-[state=checked]:bg-cobalt-600 focus-visible:outline-none",
        className
      )}
      {...props}
    >
      <RSwitch.Thumb className="pointer-events-none block h-5 w-5 translate-x-0.5 rounded-full bg-white shadow-xs transition-transform data-[state=checked]:translate-x-[22px]" />
    </RSwitch.Root>
  );
}
