"use client";

import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ShieldHalf } from "lucide-react";
import { toast } from "sonner";
import { Form } from "@/components/ui/form";
import { CharacterById } from "@/lib/utils";
import { armorFormSchema, armorToForm } from "@/app/(with-nav)/characters/add/utils";
import ArmorFields, { ArmorsFormValues } from "@/app/(with-nav)/characters/add/(items)/ArmorFields";
import TransferPicker from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/TransferPicker";
import EquipmentEditDialog, {
  EquipmentEditFooter,
} from "@/app/(with-nav)/characters/[id]/(sheet)/(forms)/EquipmentEditDialog";
import { deleteArmor, transferArmor, updateArmor } from "@/lib/actions/armors";

type Armor = CharacterById["armors"][number];

// A one-armor list, so the fields of the full character form plug in as is.
const schema = z.object({ armors: z.array(armorFormSchema).length(1) });

function EditArmorForm({
  characterId,
  campaignId,
  armor,
  close,
}: {
  characterId: number;
  campaignId: number;
  armor: Armor;
  close: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<ArmorsFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { armors: [armorToForm(armor)] },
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
        onSubmit={form.handleSubmit(({ armors: [values] }) =>
          run(() => updateArmor({ characterId, armorId: armor.id, armor: values })),
        )}
        className="flex min-h-0 flex-col"
      >
        <div className="min-h-0 overflow-y-auto p-3">
          <ArmorFields form={form} index={0} />
        </div>
        <EquipmentEditFooter
          isLoading={isLoading}
          deleteLabel="Supprimer l'armure"
          deleteDescription={`« ${armor.name} » sera définitivement supprimée.`}
          onDelete={() => run(() => deleteArmor({ characterId, armorId: armor.id }))}
        />
        <TransferPicker
          className="flex flex-col gap-2 border-t border-border p-3"
          campaignId={campaignId}
          currentCharacterId={characterId}
          onTransfer={async (toCharacterId) => {
            if (toCharacterId !== null) {
              await run(() => transferArmor({ characterId, armorId: armor.id, toCharacterId }));
            }
          }}
        />
      </form>
    </Form>
  );
}

/** Wraps a ArmorCard: clicking the card edits, transfers or deletes the armor without the full edit page. */
export default function EditArmorDialog({
  characterId,
  campaignId,
  armor,
  className,
  children,
}: {
  characterId: number;
  campaignId: number;
  armor: Armor;
  className?: string;
  children: ReactNode;
}) {
  return (
    <EquipmentEditDialog
      title="Modifier l'armure"
      itemName={armor.name}
      icon={ShieldHalf}
      accent="slate"
      className={className}
      card={children}
    >
      {(close) => (
        <EditArmorForm
          characterId={characterId}
          campaignId={campaignId}
          armor={armor}
          close={close}
        />
      )}
    </EquipmentEditDialog>
  );
}
