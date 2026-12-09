import {
  Capacity,
  Character,
  Classes,
  InventoryItem,
  MagicItem,
  SavingThrow,
  Skill,
  Skills,
} from "@prisma/client";
import { ABILITY_NAME_MAP, PROFICIENCY_BONUS_BY_LEVEL, SKILL_ABILITY_MAP } from "@/constants/maps";
import { getModifier } from "@/utils/utils";
import { AbilityNameType } from "@/types/types";
import { getLuckstoneBonus, hasAttunedMagicItem } from "@/utils/items";
import { hasPrimalKnowledge } from "@/utils/stats/rage";

export const getSkillSpecial = (
  character: Character & { capacities: Capacity[] },
  skillName: Skills,
) => {
  if (
    character.className === Classes.DRUID &&
    character.capacities.some(({ name }) => name.toLowerCase().includes("ordre primitif (mage)")) &&
    (skillName === Skills.ARCANA || skillName === Skills.NATURE)
  ) {
    return {
      skillSpecial: getModifier(character.wisdom),
      skillSpecialName: "Ordre primitif (mage)",
    };
  }
  return { skillSpecial: 0, skillSpecialName: undefined };
};

export const getSkillModifier = (
  character: Character & { skills: Skill[]; capacities: Capacity[]; magicItems: MagicItem[] },
  skillName: Skills,
  isRaging = false,
) => {
  const proficiencyBonus = PROFICIENCY_BONUS_BY_LEVEL[character.level];
  const selectedSkill = character.skills.find(({ skill }) => skill === skillName);
  const proficiencyModifier = selectedSkill?.isExpert
    ? proficiencyBonus * 2
    : selectedSkill?.isProficient
      ? proficiencyBonus
      : character.className === Classes.BARD && character.level >= 2
        ? Math.floor(proficiencyBonus / 2)
        : 0;
  const bonusModifier = selectedSkill?.modifier ?? 0;
  const baseAbility = SKILL_ABILITY_MAP[skillName];
  // Primal Knowledge lets the check use Strength; only worth it when Strength is better.
  const ability: AbilityNameType =
    hasPrimalKnowledge(character, skillName, isRaging) &&
    getModifier(character.strength) > getModifier(character[baseAbility])
      ? "strength"
      : baseAbility;
  const abilityModifier = getModifier(character[ability]);
  const { skillSpecial, skillSpecialName } = getSkillSpecial(character, skillName);
  const luckstoneModifier = getLuckstoneBonus(character);

  return {
    ability,
    isPrimalKnowledge: ability !== baseAbility,
    abilityModifier,
    proficiencyModifier,
    isProficient: selectedSkill?.isProficient,
    isExpert: selectedSkill?.isExpert,
    bonusModifier,
    skillSpecial,
    skillSpecialName,
    luckstoneModifier,
    total: abilityModifier + proficiencyModifier + bonusModifier + skillSpecial + luckstoneModifier,
  };
};

export const getPassivePerception = (
  character: Character & { skills: Skill[]; capacities: Capacity[]; magicItems: MagicItem[] },
  isRaging = false,
) => {
  return 10 + getSkillModifier(character, Skills.PERCEPTION, isRaging).total;
};

export const getSavingThrowModifier = (
  character: Character & {
    savingThrows: SavingThrow[];
    inventory: InventoryItem[];
    magicItems: MagicItem[];
  },
  ability: AbilityNameType,
) => {
  const selectedSavingThrow = character.savingThrows.find(
    ({ ability: abilityName }) => abilityName === ABILITY_NAME_MAP[ability],
  );
  const proficiencyModifier = selectedSavingThrow?.isProficient
    ? PROFICIENCY_BONUS_BY_LEVEL[character.level]
    : 0;
  const bonusModifier = selectedSavingThrow?.modifier ?? 0;
  const abilityModifier = getModifier(character[ability]);
  const protectionRingModifier = hasAttunedMagicItem(character, "anneau de protection") ? 1 : 0;
  const luckstoneModifier = getLuckstoneBonus(character);

  return {
    proficiencyModifier,
    bonusModifier,
    abilityModifier,
    protectionRingModifier,
    luckstoneModifier,
    total:
      abilityModifier +
      proficiencyModifier +
      bonusModifier +
      protectionRingModifier +
      luckstoneModifier,
  };
};
