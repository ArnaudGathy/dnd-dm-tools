"use client";

import { useOptimistic, useTransition } from "react";
import { Check, LoaderCircle, Shirt } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { setArmorEquipped } from "@/lib/actions/armors";
import { weaponChipClassName } from "@/app/(with-nav)/characters/[id]/(sheet)/(combat)/WeaponCard";

/**
 * Chip on an ArmorCard that equips / unequips the armor in one click. Equipping
 * unequips the other armors of the same kind (armure ou bouclier), so the CA
 * always follows. The state flips optimistically while the server catches up.
 */
export default function ArmorEquipToggle({
  characterId,
  armorId,
  isEquipped,
  isShield,
}: {
  characterId: number;
  armorId: number;
  isEquipped: boolean;
  isShield: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [optimisticEquipped, setOptimisticEquipped] = useOptimistic(isEquipped);

  const toggle = () => {
    const next = !optimisticEquipped;
    startTransition(async () => {
      setOptimisticEquipped(next);
      const { error } = await setArmorEquipped({ characterId, armorId, isEquipped: next });
      if (error) {
        toast.error(error);
      }
    });
  };

  const equippedLabel = isShield ? "Équipé" : "Équipée";
  const Icon = isPending ? LoaderCircle : optimisticEquipped ? Check : Shirt;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={isPending}
      title={optimisticEquipped ? "Retirer" : "Équiper"}
      className={cn(
        weaponChipClassName,
        "transition-colors hover:bg-background/70",
        optimisticEquipped ? "text-emerald-400" : "text-muted-foreground",
      )}
    >
      <Icon className={cn("size-3.5", isPending && "animate-spin")} />
      {optimisticEquipped ? equippedLabel : "Équiper"}
    </button>
  );
}
