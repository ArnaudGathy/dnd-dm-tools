"use client";

import { MouseEvent, useTransition } from "react";
import { LoaderCircle, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { parseChargeCount } from "@/lib/magicItemCharges";
import { spendMagicItemCharge } from "@/lib/actions/MagicItems";

/**
 * "-1 charge" shortcut on a magic item summary. Like CombatRelevanceToggle it
 * sits inside the row that opens the edit popover, so it swallows the click.
 * Renders nothing when the charges text has no leading number.
 */
export default function SpendChargeButton({
  itemId,
  characterId,
  charges,
  className,
}: {
  itemId: number;
  characterId: number;
  charges: string | null;
  className?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const count = parseChargeCount(charges);

  if (count === null) {
    return null;
  }

  const isEmpty = count === 0;

  const handleClick = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (isEmpty) {
      return;
    }
    startTransition(async () => {
      const { error } = await spendMagicItemCharge({ itemId, characterId });
      if (error) {
        console.error(error);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      // Stays clickable at 0 (aria-disabled only) so the tap is swallowed
      // here instead of falling through and opening the edit popover.
      disabled={isPending}
      aria-disabled={isEmpty}
      title="Dépenser une charge"
      aria-label="Dépenser une charge"
      className={cn(
        // 32px target: used mid-combat on phones, keep it thumb-sized.
        "flex size-8 shrink-0 touch-manipulation items-center justify-center rounded-md border border-indigo-400/40 bg-indigo-400/10 text-indigo-400 transition-colors",
        isEmpty
          ? "cursor-not-allowed opacity-30"
          : "hover:bg-indigo-400/20 active:bg-indigo-400/30",
        className,
      )}
    >
      {isPending ? (
        <LoaderCircle className="size-4 animate-spin" />
      ) : (
        <Minus className="size-4 stroke-[3px]" />
      )}
    </button>
  );
}
