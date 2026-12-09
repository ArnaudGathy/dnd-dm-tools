import { UseFormReturn } from "react-hook-form";
import { ArmorType } from "@prisma/client";
import { Asterisk, Check, EyeOff } from "lucide-react";
import { ARMOR_TYPE_MAP } from "@/constants/maps";
import FormFieldInput from "@/components/ui/inputs/FormFieldInput";
import FormFieldSelect from "@/components/ui/inputs/FormFieldSelect";
import FormFieldToggle from "@/components/ui/inputs/FormFieldToggle";
import { ArmorFormValues } from "@/app/(with-nav)/characters/add/utils";

/**
 * Any form holding an `armors` list: the full character form, or the sheet's
 * quick-edit dialog (a one-armor list), so both share the same fields.
 */
export type ArmorsFormValues = { armors: ArmorFormValues[] };

/** Every editable field of the armor at `armors.${index}`. */
export default function ArmorFields({
  form,
  index,
}: {
  form: UseFormReturn<ArmorsFormValues>;
  index: number;
}) {
  const fieldName = `armors.${index}` as const;
  const currentArmorType = form.watch(`${fieldName}.type`);
  const isHeavy = currentArmorType === ArmorType.HEAVY;
  const isShield = currentArmorType === ArmorType.SHIELD;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 md:grid-cols-[1fr_10rem_5rem]">
        <FormFieldInput
          formInstance={form}
          formFieldName={`${fieldName}.name`}
          label="Nom"
          labelClassName="text-sm"
          required
        />
        <FormFieldSelect
          formInstance={form}
          formFieldName={`${fieldName}.type`}
          label="Type"
          labelClassName="text-sm"
          items={ARMOR_TYPE_MAP}
        />
        <FormFieldInput
          formInstance={form}
          formFieldName={`${fieldName}.AC`}
          label="CA"
          labelClassName="text-sm"
          inputMode="numeric"
          required
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <FormFieldInput
          formInstance={form}
          formFieldName={`${fieldName}.extraEffects`}
          label="Effets supplémentaires"
          description="Armures magiques"
          labelClassName="text-sm"
        />
        {isHeavy && (
          <FormFieldInput
            formInstance={form}
            formFieldName={`${fieldName}.strengthRequirement`}
            label="Force minimum"
            labelClassName="text-sm"
            inputMode="numeric"
            required
          />
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <FormFieldToggle
          formInstance={form}
          formFieldName={`${fieldName}.isEquipped`}
          label={isShield ? "Équipé" : "Équipée"}
          icon={Check}
          accent="emerald"
        />
        {!isShield && (
          <FormFieldToggle
            formInstance={form}
            formFieldName={`${fieldName}.isProficient`}
            label="Maîtrisée"
            icon={Asterisk}
            accent="indigo"
          />
        )}
        {!isShield && (
          <FormFieldToggle
            formInstance={form}
            formFieldName={`${fieldName}.stealthDisadvantage`}
            label="Désavantage à la discrétion"
            icon={EyeOff}
            accent="red"
          />
        )}
      </div>
    </div>
  );
}
