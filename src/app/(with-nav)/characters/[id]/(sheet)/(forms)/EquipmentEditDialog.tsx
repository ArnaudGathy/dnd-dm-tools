"use client";

import { MouseEvent, ReactNode, useState } from "react";
import { Check, LoaderCircle, LucideIcon, Trash } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ToggleConfirmDialog from "@/components/ui/ToggleConfirmDialog";
import { cn } from "@/lib/utils";

const ACCENTS = {
  red: { bar: "border-l-red-500 bg-red-500/[0.07]", icon: "text-red-400" },
  slate: { bar: "border-l-slate-400 bg-slate-400/[0.07]", icon: "text-slate-300" },
} as const;

/**
 * Quick-edit modal for one piece of equipment (arme, armure). The whole sheet
 * card is the trigger, like the inventory rows; clicks on the card's own
 * buttons (attack/damage breakdowns, munitions) and inside their portaled
 * popovers keep their own behavior. Styled like the item popovers: accent
 * header bar, compact body, footer with a quiet delete and the primary save.
 * The body is unmounted on close, so reopening starts from the saved values.
 */
export default function EquipmentEditDialog({
  title,
  itemName,
  icon: Icon,
  accent,
  className,
  card,
  children,
}: {
  title: string;
  itemName: string;
  icon: LucideIcon;
  accent: keyof typeof ACCENTS;
  /** Classes of the clickable card wrapper. */
  className?: string;
  /** The sheet card content. */
  card: ReactNode;
  /** The edit form, given a callback that closes the dialog. */
  children: (close: () => void) => ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openFromCard = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    // React bubbles portal events (popovers, this dialog) through the card: ignore
    // anything outside its DOM, and any click landing on one of its own buttons.
    if (!event.currentTarget.contains(target) || target.closest("button")) {
      return;
    }
    setIsOpen(true);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Modifier : ${itemName}`}
      className={cn("cursor-pointer transition-colors hover:bg-white/[0.07]", className)}
      onClick={openFromCard}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          setIsOpen(true);
        }
      }}
    >
      {card}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className="flex max-h-[90dvh] w-[min(95vw,40rem)] max-w-none cursor-default flex-col gap-0 overflow-hidden p-0"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <header
            className={cn(
              "flex items-center gap-2 border-l-4 py-2.5 pl-3 pr-10",
              ACCENTS[accent].bar,
            )}
          >
            <Icon className={cn("size-3.5 shrink-0 stroke-[2.5px]", ACCENTS[accent].icon)} />
            <DialogTitle className="text-xs font-bold uppercase tracking-[0.12em] text-foreground/80">
              {title}
            </DialogTitle>
            <DialogDescription className="sr-only">{itemName}</DialogDescription>
          </header>
          {children(() => setIsOpen(false))}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Footer shared by the equipment quick-edit forms: confirmed delete + save. */
export function EquipmentEditFooter({
  isLoading,
  deleteLabel,
  deleteDescription,
  onDelete,
}: {
  isLoading: boolean;
  deleteLabel: string;
  deleteDescription: string;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-2 border-t border-border p-3">
      <ToggleConfirmDialog
        title={`${deleteLabel} ?`}
        description={deleteDescription}
        onConfirm={onDelete}
      >
        {(setConfirmOpen) => (
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={deleteLabel}
            className="h-10 w-10 shrink-0 text-red-400 hover:text-red-400"
            onClick={() => setConfirmOpen(true)}
            disabled={isLoading}
          >
            <Trash />
          </Button>
        )}
      </ToggleConfirmDialog>
      <Button type="submit" className="flex-1" disabled={isLoading}>
        {isLoading ? (
          <LoaderCircle className="size-6 animate-spin" />
        ) : (
          <>
            <Check /> Enregistrer
          </>
        )}
      </Button>
    </div>
  );
}
