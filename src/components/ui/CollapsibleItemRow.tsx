"use client";

import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * List row whose header toggles a fully hidden description.
 * `actions` sit on the right (edit, assign…) and don't toggle the description.
 */
export default function CollapsibleItemRow({
  header,
  description,
  actions,
}: {
  header: ReactNode;
  description?: string | null;
  actions: ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasDescription = !!description;

  return (
    <li className="flex flex-col gap-1 py-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <button
          type="button"
          disabled={!hasDescription}
          aria-expanded={hasDescription ? isExpanded : undefined}
          onClick={() => setIsExpanded((v) => !v)}
          className={cn(
            "flex items-center gap-2 rounded p-2 text-left",
            hasDescription ? "cursor-pointer hover:bg-white/5" : "cursor-default",
          )}
        >
          <span className="space-x-2">{header}</span>
          {hasDescription && (
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-muted-foreground transition-transform",
                isExpanded && "rotate-180",
              )}
            />
          )}
        </button>
        <div className="flex items-center gap-2">{actions}</div>
      </div>
      {hasDescription && isExpanded && (
        <p className="whitespace-pre-wrap px-2 text-sm leading-4 text-muted-foreground">
          {description}
        </p>
      )}
    </li>
  );
}
