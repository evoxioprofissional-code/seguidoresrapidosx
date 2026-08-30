"use client";

import * as React from "react";
import * as RMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export const Dropdown = RMenu.Root;
export const DropdownTrigger = RMenu.Trigger;

export function DropdownContent({
  className,
  children,
  align = "end",
}: {
  className?: string;
  children: React.ReactNode;
  align?: "start" | "center" | "end";
}) {
  return (
    <RMenu.Portal>
      <RMenu.Content
        align={align}
        sideOffset={6}
        className={cn(
          "z-50 min-w-[200px] overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-pop data-[state=open]:animate-[fade-up_0.16s_ease]",
          className
        )}
      >
        {children}
      </RMenu.Content>
    </RMenu.Portal>
  );
}

export function DropdownItem({
  className,
  danger,
  ...props
}: React.ComponentPropsWithoutRef<typeof RMenu.Item> & { danger?: boolean }) {
  return (
    <RMenu.Item
      className={cn(
        "flex h-9 cursor-pointer select-none items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none transition-colors",
        danger
          ? "text-rose-600 data-[highlighted]:bg-rose-50"
          : "text-ink-700 data-[highlighted]:bg-cobalt-50 data-[highlighted]:text-cobalt-700",
        className
      )}
      {...props}
    />
  );
}

export function DropdownLabel({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RMenu.Label>) {
  return (
    <RMenu.Label
      className={cn("px-2.5 py-1.5 text-xs font-medium text-ink-400", className)}
      {...props}
    />
  );
}

export function DropdownSeparator() {
  return <RMenu.Separator className="my-1 h-px bg-line" />;
}
