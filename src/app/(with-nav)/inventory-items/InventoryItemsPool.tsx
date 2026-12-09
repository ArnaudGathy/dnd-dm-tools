"use client";

import SheetCard from "@/components/ui/SheetCard";
import CollapsibleItemRow from "@/components/ui/CollapsibleItemRow";
import { Button } from "@/components/ui/button";
import { Pencil, Plus } from "lucide-react";
import { InventoryItem } from "@prisma/client";
import AddInventoryItem from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/AddInventoryItem";
import AssignInventoryItem from "@/app/(with-nav)/inventory-items/AssignInventoryItem";
import { useGroupFromCampaign } from "@/hooks/useGroupFromCampaign";

export default function InventoryItemsPool({ items }: { items: InventoryItem[] }) {
  const hasItems = items.length > 0;
  const characters = useGroupFromCampaign();

  return (
    <SheetCard className="relative flex flex-col gap-4">
      <AddInventoryItem characterId={null} className="absolute right-4" title="Créer un objet">
        <Button size="sm">
          <Plus />
        </Button>
      </AddInventoryItem>
      <span className="mb-2 flex self-center text-2xl font-bold">Objets non assignés</span>

      <ul className="flex flex-col divide-y divide-white/10">
        {!hasItems && (
          <li className="flex self-center p-2 leading-none">
            <span className="text-sm text-muted-foreground">Aucun objet en attente</span>
          </li>
        )}
        {hasItems &&
          items.map((inventoryItem) => (
            <CollapsibleItemRow
              key={inventoryItem.id}
              description={inventoryItem.description}
              header={
                <>
                  <span className="leading-5">{`${inventoryItem.quantity ?? "1"}`}</span>
                  <span className="leading-5">{inventoryItem.name}</span>
                  {inventoryItem.value && (
                    <span className="text-sm text-slate-400">({inventoryItem.value})</span>
                  )}
                </>
              }
              actions={
                <>
                  <AddInventoryItem
                    characterId={null}
                    item={inventoryItem}
                    title="Modifier un objet"
                  >
                    <Button size="icon" variant="ghost" aria-label="Modifier" className="size-9">
                      <Pencil />
                    </Button>
                  </AddInventoryItem>
                  <AssignInventoryItem itemId={inventoryItem.id} characters={characters} />
                </>
              }
            />
          ))}
      </ul>
    </SheetCard>
  );
}
