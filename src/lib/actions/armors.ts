"use server";
import "server-only";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { ArmorType } from "@prisma/client";
import { ArmorFormValues, backendArmorSchema } from "@/app/(with-nav)/characters/add/utils";
import { armorRowData } from "@/lib/equipmentPersistence";

/** Quick edit from the sheet: rewrites one armor without the full character form. */
export async function updateArmor({
  characterId,
  armorId,
  armor,
}: {
  characterId: number;
  armorId: number;
  armor: ArmorFormValues;
}): Promise<{ error?: string; message?: string }> {
  const validation = backendArmorSchema.safeParse(armor);
  if (!validation.success) {
    console.error(validation.error);
    return { error: "Armure invalide, vérifiez les champs." };
  }

  try {
    const { count } = await prisma.armor.updateMany({
      where: { id: armorId, characterId },
      data: armorRowData(validation.data),
    });
    if (count === 0) {
      return { error: "Armure introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "La modification de l'armure a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  return { message: "Armure modifiée", error: "" };
}

export async function deleteArmor({
  characterId,
  armorId,
}: {
  characterId: number;
  armorId: number;
}): Promise<{ error?: string; message?: string }> {
  try {
    const { count } = await prisma.armor.deleteMany({ where: { id: armorId, characterId } });
    if (count === 0) {
      return { error: "Armure introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "La suppression de l'armure a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  return { message: "Armure supprimée", error: "" };
}

/** Gives the armor to another character; it arrives unequipped. */
export async function transferArmor({
  characterId,
  armorId,
  toCharacterId,
}: {
  characterId: number;
  armorId: number;
  toCharacterId: number;
}): Promise<{ error?: string; message?: string }> {
  try {
    const { count } = await prisma.armor.updateMany({
      where: { id: armorId, characterId },
      data: { characterId: toCharacterId, isEquipped: false },
    });
    if (count === 0) {
      return { error: "Armure introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "Le transfert de l'armure a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  revalidatePath(`/characters/${toCharacterId}`);
  return { message: "Armure transférée", error: "" };
}

/**
 * Equip / unequip toggle from the sheet. The AC only reads one body armor and
 * one shield, so equipping one unequips the others of the same kind.
 */
export async function setArmorEquipped({
  characterId,
  armorId,
  isEquipped,
}: {
  characterId: number;
  armorId: number;
  isEquipped: boolean;
}): Promise<{ error?: string; message?: string }> {
  try {
    const found = await prisma.$transaction(async (tx) => {
      const armor = await tx.armor.findFirst({ where: { id: armorId, characterId } });
      if (!armor) {
        return false;
      }
      if (isEquipped) {
        const isShield = armor.type === ArmorType.SHIELD;
        await tx.armor.updateMany({
          where: {
            characterId,
            id: { not: armorId },
            type: isShield ? ArmorType.SHIELD : { not: ArmorType.SHIELD },
          },
          data: { isEquipped: false },
        });
      }
      await tx.armor.update({ where: { id: armorId }, data: { isEquipped } });
      return true;
    });
    if (!found) {
      return { error: "Armure introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "Le changement d'équipement a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  return { message: isEquipped ? "Armure équipée" : "Armure retirée", error: "" };
}
