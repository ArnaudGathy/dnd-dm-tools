"use server";
import "server-only";

import prisma from "@/lib/prisma";
import { backendMagicItemSchema, MagicItemFormSchema } from "@/app/(with-nav)/characters/add/utils";
import { revalidatePath } from "next/cache";
import { parseChargeCount, spendOneCharge } from "@/lib/magicItemCharges";

export const addMagicItem = async (
  data: MagicItemFormSchema,
  characterId: number | null,
  itemId?: number,
) => {
  const validated = backendMagicItemSchema.safeParse(data);

  if (!validated.success) {
    console.error(validated.error);
    return JSON.stringify(validated.error, null, 2);
  }

  const item = {
    name: validated.data.name,
    description: validated.data.description,
    charges: validated.data.charges,
    rarity: validated.data.rarity,
    isAttuned: validated.data.isAttuned,
    characterId: characterId,
  };

  if (itemId) {
    await prisma.magicItem.update({
      where: { id: itemId },
      data: item,
    });
  } else {
    await prisma.magicItem.create({
      data: item,
    });
  }

  if (characterId) {
    revalidatePath(`/characters/${characterId}`);
  } else {
    revalidatePath("/magic-items");
  }
};

export const assignMagicItemToCharacter = async ({
  itemId,
  characterId,
}: {
  itemId: number;
  characterId: number;
}) => {
  await prisma.magicItem.update({
    where: { id: itemId },
    data: { characterId },
  });

  revalidatePath("/magic-items");
  revalidatePath(`/characters/${characterId}`);
};

/** `toCharacterId: null` returns the item to the DM's pool (/dm-tools). */
export const transferMagicItem = async ({
  itemId,
  fromCharacterId,
  toCharacterId,
}: {
  itemId: number;
  fromCharacterId: number;
  toCharacterId: number | null;
}) => {
  await prisma.magicItem.update({
    where: { id: itemId },
    data:
      toCharacterId === null
        ? { characterId: null, isAttuned: false, isCombatRelevant: false }
        : { characterId: toCharacterId },
  });

  revalidatePath(`/characters/${fromCharacterId}`);
  if (toCharacterId === null) {
    revalidatePath("/dm-tools");
    revalidatePath("/magic-items");
  } else {
    revalidatePath(`/characters/${toCharacterId}`);
  }
};

export const deleteMagicItem = async (itemId: number) => {
  await prisma.magicItem.delete({
    where: { id: itemId },
  });
  revalidatePath("/characters");
  revalidatePath("/magic-items");
};

/** Toggles whether the item is mirrored in the Combat tab's "Objets de combat"
 *  panel. Purely a display flag — the item stays in the inventory either way. */
export const setMagicItemCombatRelevance = async ({
  itemId,
  characterId,
  isCombatRelevant,
}: {
  itemId: number;
  characterId: number;
  isCombatRelevant: boolean;
}) => {
  await prisma.magicItem.update({
    where: { id: itemId },
    data: { isCombatRelevant },
  });

  revalidatePath(`/characters/${characterId}`);
};

/** Quick "-1 charge" from the item summaries. Computed from the stored value
 *  (not the client's copy) so rapid taps can't resurrect spent charges. */
export const spendMagicItemCharge = async ({
  itemId,
  characterId,
}: {
  itemId: number;
  characterId: number;
}) => {
  const item = await prisma.magicItem.findUnique({
    where: { id: itemId },
    select: { charges: true },
  });

  const count = parseChargeCount(item?.charges);
  if (!item?.charges || count === null) {
    return { error: "Cet objet n'a pas de charges." };
  }
  if (count === 0) {
    return { error: "Plus aucune charge disponible." };
  }

  await prisma.magicItem.update({
    where: { id: itemId },
    data: { charges: spendOneCharge(item.charges) },
  });

  revalidatePath(`/characters/${characterId}`);
  return { error: "" };
};
