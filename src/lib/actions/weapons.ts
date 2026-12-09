"use server";
import "server-only";

import { z } from "zod";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { backendWeaponSchema, WeaponFormValues } from "@/app/(with-nav)/characters/add/utils";
import { syncWeaponDamages, weaponRowData } from "@/lib/equipmentPersistence";

export const updateWeaponAmmunitionCount = async (weaponId: number, ammunitionCount?: number) => {
  const validation = z
    .object({
      ammunitionCount: z.number().min(0).max(20),
    })
    .safeParse({
      ammunitionCount,
    });

  if (validation.success) {
    await prisma.weapon.update({
      where: { id: weaponId },
      data: { ammunitionCount: validation.data.ammunitionCount },
    });
    revalidatePath("/characters");
  } else {
    console.error(validation.error);
  }
};

/**
 * Quick edit from the sheet: rewrites one weapon (and its damages) without
 * going through the full character form. Its position is left untouched.
 */
export async function updateWeapon({
  characterId,
  weaponId,
  weapon,
}: {
  characterId: number;
  weaponId: number;
  weapon: WeaponFormValues;
}): Promise<{ error?: string; message?: string }> {
  const validation = backendWeaponSchema.safeParse(weapon);
  if (!validation.success) {
    console.error(validation.error);
    return { error: "Arme invalide, vérifiez les champs." };
  }

  try {
    const found = await prisma.$transaction(async (tx) => {
      const current = await tx.weapon.findFirst({
        where: { id: weaponId, characterId },
        include: { damages: { orderBy: [{ id: "asc" }] } },
      });
      if (!current) {
        return false;
      }
      await tx.weapon.update({ where: { id: current.id }, data: weaponRowData(validation.data) });
      await syncWeaponDamages(tx, current.id, current.damages, validation.data.damages);
      return true;
    });
    if (!found) {
      return { error: "Arme introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "La modification de l'arme a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  return { message: "Arme modifiée", error: "" };
}

export async function deleteWeapon({
  characterId,
  weaponId,
}: {
  characterId: number;
  weaponId: number;
}): Promise<{ error?: string; message?: string }> {
  try {
    // Damages go with the weapon (ON DELETE CASCADE).
    const { count } = await prisma.weapon.deleteMany({ where: { id: weaponId, characterId } });
    if (count === 0) {
      return { error: "Arme introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "La suppression de l'arme a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  return { message: "Arme supprimée", error: "" };
}

/** Gives the weapon (with its damages) to another character, at the end of their list. */
export async function transferWeapon({
  characterId,
  weaponId,
  toCharacterId,
}: {
  characterId: number;
  weaponId: number;
  toCharacterId: number;
}): Promise<{ error?: string; message?: string }> {
  try {
    const { _max } = await prisma.weapon.aggregate({
      where: { characterId: toCharacterId },
      _max: { position: true },
    });
    const { count } = await prisma.weapon.updateMany({
      where: { id: weaponId, characterId },
      data: { characterId: toCharacterId, position: (_max.position ?? -1) + 1 },
    });
    if (count === 0) {
      return { error: "Arme introuvable." };
    }
  } catch (e) {
    console.error(e);
    return { error: "Le transfert de l'arme a échoué." };
  }

  revalidatePath(`/characters/${characterId}`);
  revalidatePath(`/characters/${toCharacterId}`);
  return { message: "Arme transférée", error: "" };
}
