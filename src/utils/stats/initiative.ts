import { Capacity, Character, MagicItem } from "@prisma/client";
import { getLuckstoneBonus } from "@/utils/items";
import { addSignToNumber, getModifier } from "@/utils/utils";
import { PROFICIENCY_BONUS_BY_LEVEL } from "@/constants/maps";

export const getInitiativeModifier = (
  character: Character & { capacities: Capacity[]; magicItems: MagicItem[] },
) => {
  const initiativeBonus = character.initiativeBonus;
  const dexterityModifier = getModifier(character.dexterity);

  const hasAlertFeat = !!character.capacities.find(
    ({ name }) => name.toLowerCase().includes("vigilant") || name.toLowerCase().includes("alert"),
  );
  const alertModifier = hasAlertFeat ? PROFICIENCY_BONUS_BY_LEVEL[character.level] : 0;
  // 2024 rules: initiative is a Dexterity check, so ability-check bonuses apply.
  const luckstoneModifier = getLuckstoneBonus(character);

  return {
    initiativeBonus,
    dexterityModifier,
    alertModifier,
    luckstoneModifier,
    total: addSignToNumber(initiativeBonus + dexterityModifier + alertModifier + luckstoneModifier),
  };
};
