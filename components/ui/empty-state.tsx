import * as React from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-14 text-center",
        className
      )}
    >
      <div className="relative mb-4">
        <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-cobalt-50 blur-xl opacity-70" />
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface shadow-xs">
          <Icon className="h-6 w-6 text-cobalt-600" />
        </div>
      </div>
      <p className="text-[15px] font-semibold text-ink-900">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-ink-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
