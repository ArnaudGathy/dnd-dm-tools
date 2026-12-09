import "server-only";

import { z } from "zod";
import { ArmorType, Prisma, WeaponDamage, WeaponType } from "@prisma/client";
import { backendArmorSchema, backendWeaponSchema } from "@/app/(with-nav)/characters/add/utils";

export type IncomingWeapon = z.infer<typeof backendWeaponSchema>;
export type IncomingArmor = z.infer<typeof backendArmorSchema>;

/**
 * Weapon columns to persist, minus its damages. Fields that don't apply to the
 * weapon type are cleared, so switching an arc to an épée drops its munitions.
 */
export const weaponRowData = (weapon: IncomingWeapon) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { damages, weaponId, ...weaponData } = weapon;
  return {
    ...weaponData,
    reach: weaponData.type !== WeaponType.RANGED ? weaponData.reach : null,
    range: weaponData.type !== WeaponType.MELEE ? weaponData.range : null,
    longRange: weaponData.type !== WeaponType.MELEE ? weaponData.longRange : null,
    ammunitionCount: weaponData.type === WeaponType.RANGED ? weaponData.ammunitionCount : null,
    ammunitionType: weaponData.type === WeaponType.RANGED ? weaponData.ammunitionType : null,
  };
};

/** Armor columns to persist, with type-irrelevant fields reset. */
export const armorRowData = (armor: IncomingArmor) => ({
  ...armor,
  strengthRequirement: armor.type === ArmorType.HEAVY ? armor.strengthRequirement : null,
  stealthDisadvantage: armor.type !== ArmorType.SHIELD ? armor.stealthDisadvantage : false,
});

/** Damages are matched by index within their own weapon: update, then create or delete the rest. */
export const syncWeaponDamages = async (
  tx: Prisma.TransactionClient,
  weaponId: number,
  existing: WeaponDamage[],
  incoming: IncomingWeapon["damages"],
) => {
  const maxDamages = Math.max(existing.length, incoming.length);
  for (let j = 0; j < maxDamages; j++) {
    const existingDamage = existing[j];
    const incomingDamage = incoming[j];
    if (existingDamage && incomingDamage) {
      await tx.weaponDamage.update({ where: { id: existingDamage.id }, data: incomingDamage });
    } else if (incomingDamage) {
      await tx.weaponDamage.create({ data: { ...incomingDamage, weaponId } });
    } else if (existingDamage) {
      await tx.weaponDamage.delete({ where: { id: existingDamage.id } });
    }
  }
};
