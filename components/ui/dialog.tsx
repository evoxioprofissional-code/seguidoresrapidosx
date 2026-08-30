"use client";

import * as React from "react";
import * as RDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = RDialog.Root;
export const DialogTrigger = RDialog.Trigger;
export const DialogClose = RDialog.Close;

export function DialogContent({
  className,
  children,
  title,
  description,
}: {
  className?: string;
  children: React.ReactNode;
  title?: string;
  description?: string;
}) {
  return (
    <RDialog.Portal>
      <RDialog.Overlay className="fixed inset-0 z-50 bg-navy-950/40 backdrop-blur-[2px] data-[state=open]:animate-[fade-up_0.2s_ease]" />
      <RDialog.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface shadow-pop focus:outline-none data-[state=open]:animate-[fade-up_0.24s_cubic-bezier(0.16,1,0.3,1)]",
          className
        )}
      >
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
            <div>
              {title && (
                <RDialog.Title className="font-display text-xl font-semibold text-ink-900">
                  {title}
                </RDialog.Title>
              )}
              {description && (
                <RDialog.Description className="mt-1 text-sm text-ink-400">
                  {description}
                </RDialog.Description>
              )}
            </div>
            <RDialog.Close className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-ink-900/[0.05] hover:text-ink-900">
              <X className="h-5 w-5" />
              <span className="sr-only">Fechar</span>
            </RDialog.Close>
          </div>
        )}
        {children}
      </RDialog.Content>
    </RDialog.Portal>
  );
}
