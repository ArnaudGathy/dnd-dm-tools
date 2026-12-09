"use client";

import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Swords } from "lucide-react";
import { toast } from "sonner";
import { Form } from "@/components/ui/form";
import { CharacterById } from "@/lib/utils";
import { weaponFormSchema, weaponToForm } from "@/app/(with-nav)/characters/add/utils";
import WeaponFields, {
  WeaponsFormValues,
} from "@/app/(with-nav)/characters/add/(items)/WeaponFields";
import TransferPicker from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/TransferPicker";
import EquipmentEditDialog, {
  EquipmentEditFooter,
} from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/EquipmentEditDialog";
import { deleteWeapon, transferWeapon, updateWeapon } from "@/lib/actions/weapons";

type Weapon = CharacterById["weapons"][number];

// A one-weapon list, so the fields of the full character form plug in as is.
const schema = z.object({ weapons: z.array(weaponFormSchema).length(1) });

function EditWeaponForm({
  characterId,
  campaignId,
  weapon,
  close,
}: {
  characterId: number;
  campaignId: number;
  weapon: Weapon;
  close: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<WeaponsFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { weapons: [weaponToForm(weapon)] },
  });

  const run = async (action: () => Promise<{ error?: string }>) => {
    setIsLoading(true);
    const { error } = await action();
    setIsLoading(false);
    if (error) {
      toast.error(error);
      return;
    }
    close();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(({ weapons: [values] }) =>
          run(() => updateWeapon({ characterId, weaponId: weapon.id, weapon: values })),
        )}
        className="flex min-h-0 flex-col"
      >
        <div className="min-h-0 overflow-y-auto p-3">
          <WeaponFields form={form} index={0} />
        </div>
        <EquipmentEditFooter
          isLoading={isLoading}
          deleteLabel="Supprimer l'arme"
          deleteDescription={`« ${weapon.name} » sera définitivement supprimée.`}
          onDelete={() => run(() => deleteWeapon({ characterId, weaponId: weapon.id }))}
        />
        <TransferPicker
          className="flex flex-col gap-2 border-t border-border p-3"
          campaignId={campaignId}
          currentCharacterId={characterId}
          onTransfer={async (toCharacterId) => {
            if (toCharacterId !== null) {
              await run(() => transferWeapon({ characterId, weaponId: weapon.id, toCharacterId }));
            }
          }}
        />
      </form>
    </Form>
  );
}

/** Wraps a WeaponCard: clicking the card edits, transfers or deletes the weapon without the full edit page. */
export default function EditWeaponDialog({
  characterId,
  campaignId,
  weapon,
  className,
  children,
}: {
  characterId: number;
  campaignId: number;
  weapon: Weapon;
  className?: string;
  children: ReactNode;
}) {
  return (
    <EquipmentEditDialog
      title="Modifier l'arme"
      itemName={weapon.name}
      icon={Swords}
      accent="red"
      className={className}
      card={children}
    >
      {(close) => (
        <EditWeaponForm
          characterId={characterId}
          campaignId={campaignId}
          weapon={weapon}
          close={close}
        />
      )}
    </EquipmentEditDialog>
  );
}
