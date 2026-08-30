"use client";

import * as React from "react";
import * as RTabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = RTabs.Root;

export function TabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RTabs.List>) {
  return (
    <RTabs.List
      className={cn(
        "inline-flex items-center gap-1 rounded-xl border border-line bg-surface p-1",
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RTabs.Trigger>) {
  return (
    <RTabs.Trigger
      className={cn(
        "inline-flex h-8 items-center rounded-lg px-3 text-[13px] font-medium text-ink-400 transition-colors",
        "hover:text-ink-900 data-[state=active]:bg-cobalt-50 data-[state=active]:text-cobalt-700",
        className
      )}
      {...props}
    />
  );
}

export const TabsContent = RTabs.Content;
