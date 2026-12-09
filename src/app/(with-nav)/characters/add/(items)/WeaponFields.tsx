import { UseFormReturn } from "react-hook-form";
import { WeaponType } from "@prisma/client";
import { Asterisk } from "lucide-react";
import { ABILITY_NAME_MAP_TO_FR, AMMUNITION_TYPE_MAP, WEAPON_TYPE_MAP } from "@/constants/maps";
import FormFieldInput from "@/components/ui/inputs/FormFieldInput";
import FormFieldSelect from "@/components/ui/inputs/FormFieldSelect";
import FormFieldToggle from "@/components/ui/inputs/FormFieldToggle";
import WeaponDamagesArray from "@/app/(with-nav)/characters/add/(items)/WeaponDamagesArray";
import { WeaponFormValues } from "@/app/(with-nav)/characters/add/utils";

/**
 * Any form holding a `weapons` list: the full character form, or the sheet's
 * quick-edit dialog (a one-weapon list), so both share the same fields.
 */
export type WeaponsFormValues = { weapons: WeaponFormValues[] };

/** Every editable field of the weapon at `weapons.${index}`, damages included. */
export default function WeaponFields({
  form,
  index,
}: {
  form: UseFormReturn<WeaponsFormValues>;
  index: number;
}) {
  const fieldName = `weapons.${index}` as const;
  const currentWeaponType = form.watch(`${fieldName}.type`);
  const hasReach = currentWeaponType !== WeaponType.RANGED;
  const hasRange = currentWeaponType !== WeaponType.MELEE;
  const hasAmmunition = currentWeaponType === WeaponType.RANGED;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 md:grid-cols-2">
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
          items={WEAPON_TYPE_MAP}
        />
        <FormFieldSelect
          formInstance={form}
          formFieldName={`${fieldName}.abilityModifier`}
          label="Caractéristique"
          labelClassName="text-sm"
          items={ABILITY_NAME_MAP_TO_FR}
        />
        <FormFieldInput
          formInstance={form}
          formFieldName={`${fieldName}.attackBonus`}
          label="Bonus d'attaque"
          description="Armes magique uniquement"
          labelClassName="text-sm"
        />
      </div>

      {(hasReach || hasRange || hasAmmunition) && (
        <div className="grid gap-3 md:grid-cols-2">
          {hasReach && (
            <FormFieldInput
              formInstance={form}
              formFieldName={`${fieldName}.reach`}
              label="Allonge"
              description="En cases"
              labelClassName="text-sm"
              inputMode="numeric"
              required
            />
          )}
          {hasRange && (
            <FormFieldInput
              formInstance={form}
              formFieldName={`${fieldName}.range`}
              label="Portée"
              description="En cases"
              labelClassName="text-sm"
              inputMode="numeric"
              required
            />
          )}
          {hasRange && (
            <FormFieldInput
              formInstance={form}
              formFieldName={`${fieldName}.longRange`}
              label="Portée longue"
              description="En cases"
              labelClassName="text-sm"
              inputMode="numeric"
              required
            />
          )}
          {hasAmmunition && (
            <FormFieldSelect
              formInstance={form}
              formFieldName={`${fieldName}.ammunitionType`}
              label="Munitions"
              labelClassName="text-sm"
              placeholder="Type de munitions"
              items={AMMUNITION_TYPE_MAP}
              required
            />
          )}
          {hasAmmunition && (
            <FormFieldInput
              formInstance={form}
              formFieldName={`${fieldName}.ammunitionCount`}
              label="Quantité de munitions"
              labelClassName="text-sm"
              inputMode="numeric"
              required
            />
          )}
        </div>
      )}

      <div className="grid items-end gap-3 md:grid-cols-[1fr_auto]">
        <FormFieldInput
          formInstance={form}
          formFieldName={`${fieldName}.extraEffects`}
          label="Effets supplémentaires"
          description="Armes magiques, bottes d'armes"
          labelClassName="text-sm"
        />
        <FormFieldToggle
          formInstance={form}
          formFieldName={`${fieldName}.isProficient`}
          label="Maîtrisée"
          icon={Asterisk}
          accent="indigo"
        />
      </div>

      <WeaponDamagesArray form={form} index={index} />
    </div>
  );
}
