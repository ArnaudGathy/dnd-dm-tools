import {
  RessourceName,
  UseRessource,
  useRessourceStorage,
} from "@/app/(with-nav)/characters/[id]/(sheet)/(spells)/useRessouceStorage";
import {
  Feather,
  Book,
  Brain,
  BrainCircuit,
  Clover,
  CopyCheck,
  Cross,
  Crosshair,
  Dice3Icon,
  Drama,
  Eye,
  EyeOff,
  Flame,
  Gavel,
  GraduationCap,
  HandFist,
  HandHelping,
  Handshake,
  Heart,
  HeartPlus,
  Mountain,
  PawPrint,
  RefreshCcw,
  RefreshCcwDot,
  ShieldPlus,
  Sparkles,
  Sprout,
  Star,
  SwordIcon,
  Waves,
  Music,
  Angry,
  Hourglass,
  Skull,
  HeartPulse,
  Megaphone,
  Sun,
  WandSparkles,
  Footprints,
  ShieldHalf,
  SunMedium,
  Zap,
  Dices,
  FlameKindling,
  ScanEye,
  Spool,
  Dice5,
  Scissors,
  Link2,
} from "lucide-react";
import { Classes, Races, Subclasses } from "@prisma/client";
import {
  CLERIC_CHANNEL_DIVINITY_PER_LEVEL,
  DRUID_WILD_SHAPE_PER_LEVEL,
  PROFICIENCY_BONUS_BY_LEVEL,
  RANGER_HUNTERS_MARK_PER_LEVEL,
  ROGUE_SOULKNIFE_PSI_DICES_PER_LEVEL,
  FIGHTER_SECOND_WIND_PER_LEVEL,
  HIT_DICE_MAP,
  FIGHTER_ACTION_SURGE_PER_LEVEL,
  FIGHTER_UNYIELDING_PER_LEVEL,
  FIGHTER_WAR_MASTER_SUPERIORITY_DICE_PER_LEVEL,
  BARBARIAN_RAGES_PER_LEVEL,
  BARBARIAN_ZEALOT_WARRIOR_OF_THE_GODS_PER_LEVEL,
} from "@/constants/maps";
import { addSignToNumber, getModifier } from "@/utils/utils";
import { filter, reduce, sortBy } from "remeda";
import { ReactNode } from "react";
import { CharacterById } from "@/lib/utils";

export type DisplayRessource = CommonRessource & {
  useRessource: UseRessource;
};

type CommonRessource = {
  name: string;
  icon: ReactNode;
  ressourceName: RessourceName;
};

type RessourceDefinition = CommonRessource & {
  condition?: boolean;
  total: number;
};

export default function useRessourceData({ character }: { character: CharacterById }) {
  const {
    ressources: {
      getSpecificRessource,
      longRest,
      shortRest,
      sortRessources,
      shortRestReset,
      sorceryRestoration,
      restoresSpellSlotsOnShortRest,
    },
    spellsSlots,
  } = useRessourceStorage(character);

  const conModifier = getModifier(character.constitution);

  const general: RessourceDefinition[] = [
    {
      name: "Inspiration",
      icon: <Book />,
      ressourceName: "inspiration",
      total: character.race === Races.HUMAN ? 2 : 1,
    },
    {
      name: `Dés de vie (${HIT_DICE_MAP[character.className]}${conModifier !== 0 ? addSignToNumber(conModifier) : ""})`,
      icon: <Heart />,
      ressourceName: "healthDices",
      total: character.level,
    },
  ];
  const feats: RessourceDefinition[] = [
    {
      name: "Chance",
      icon: <Clover />,
      ressourceName: "luckyFeat",
      total: PROFICIENCY_BONUS_BY_LEVEL[character.level],
      condition: character.capacities.some(
        ({ name }) =>
          name.toLowerCase().includes("lucky") || name.toLowerCase().includes("chanceux"),
      ),
    },
  ];

  const aasimar: RessourceDefinition[] = [
    {
      name: "Mains de guérison",
      icon: <HandHelping />,
      ressourceName: "healingHands",
      total: 1,
      condition: character.race === Races.AASIMAR,
    },
    {
      name: "Révélation Céleste",
      icon: <Drama />,
      ressourceName: "celestialRevelation",
      total: 1,
      condition: character.race === Races.AASIMAR && character.level >= 3,
    },
  ];
  const goliath: RessourceDefinition[] = [
    {
      name: "Ascendance du géant",
      icon: <Mountain />,
      ressourceName: "giantAncestry",
      total: PROFICIENCY_BONUS_BY_LEVEL[character.level],
      condition: character.race === Races.GOLIATH,
    },
  ];
  const dragonborn: RessourceDefinition[] = [
    {
      name: "Souffle draconique",
      icon: <Flame />,
      ressourceName: "draconicBreath",
      total: PROFICIENCY_BONUS_BY_LEVEL[character.level],
      condition: character.race === Races.DRAGONBORN,
    },
    {
      name: "Vol draconique",
      icon: <Feather />,
      ressourceName: "draconicFlight",
      total: 1,
      condition: character.race === Races.DRAGONBORN && character.level >= 5,
    },
  ];

  const sorcerer: RessourceDefinition[] = [
    {
      name: "Points de Sorcellerie",
      icon: <Sparkles />,
      ressourceName: "sorceryPoints",
      total: character.level,
      condition: character.className === Classes.SORCERER && character.level >= 2,
    },
    {
      name: "Sorcellerie innée",
      icon: <Flame />,
      ressourceName: "innateSorcery",
      total: 2,
      condition: character.className === Classes.SORCERER,
    },
    {
      name: "Marée du chaos",
      icon: <Waves />,
      ressourceName: "tidesOfChaos",
      total: 1,
      condition:
        character.className === Classes.SORCERER &&
        character.subclassName === Subclasses.WILD_MAGIC &&
        character.level >= 3,
    },
    {
      name: "Bouffée de chaos",
      icon: <GraduationCap />,
      ressourceName: "tamedSurge",
      total: 1,
      condition:
        character.className === Classes.SORCERER &&
        character.subclassName === Subclasses.WILD_MAGIC &&
        character.level >= 18,
    },
  ];
  const rogue: RessourceDefinition[] = [
    {
      name: "Dés Psi",
      icon: <Brain />,
      ressourceName: "psiDices",
      total: ROGUE_SOULKNIFE_PSI_DICES_PER_LEVEL[character.level],
      condition:
        character.className === Classes.ROGUE &&
        character.subclassName === Subclasses.SOULKNIFE &&
        character.level >= 3,
    },
    {
      name: "Rupture spirituelle",
      icon: <BrainCircuit />,
      ressourceName: "spiritualRupture",
      total: 1,
      condition:
        character.className === Classes.ROGUE &&
        character.subclassName === Subclasses.SOULKNIFE &&
        character.level >= 17,
    },
    {
      name: "Coup de chance",
      icon: <Clover />,
      ressourceName: "luckyStrike",
      total: 1,
      condition: character.className === Classes.ROGUE && character.level === 20,
    },
  ];
  const ranger: RessourceDefinition[] = [
    {
      name: "Ennemi juré",
      icon: <Crosshair />,
      ressourceName: "huntersMark",
      total: RANGER_HUNTERS_MARK_PER_LEVEL[character.level],
      condition: character.className === Classes.RANGER,
    },
    {
      name: "Infatigable",
      icon: <HeartPlus />,
      ressourceName: "tireless",
      total: Math.max(1, getModifier(character.wisdom)),
      condition: character.className === Classes.RANGER && character.level >= 10,
    },
    {
      name: "Voile Naturel",
      icon: <EyeOff />,
      ressourceName: "naturesVeil",
      total: Math.max(1, getModifier(character.wisdom)),
      condition: character.className === Classes.RANGER && character.level >= 14,
    },
  ];
  const monk: RessourceDefinition[] = [
    {
      name: "Points de Credo",
      icon: <HandFist />,
      ressourceName: "focusPoints",
      total: character.level,
      condition: character.className === Classes.MONK,
    },
    {
      name: "Métabolisme",
      icon: <Sprout />,
      ressourceName: "uncannyMetabolism",
      total: 1,
      condition: character.className === Classes.MONK && character.level >= 2,
    },
    {
      name: "Déluge",
      icon: <HandHelping />,
      ressourceName: "flurryOfHealingAndHarm",
      total: Math.max(1, getModifier(character.wisdom)),
      condition:
        character.className === Classes.MONK &&
        character.subclassName === Subclasses.WAY_OF_MERCY &&
        character.level >= 11,
    },
    {
      name: "Ultime Miséricorde",
      icon: <Cross />,
      ressourceName: "handOfUltimateMercy",
      total: 1,
      condition:
        character.className === Classes.MONK &&
        character.subclassName === Subclasses.WAY_OF_MERCY &&
        character.level >= 17,
    },
  ];
  const cleric: RessourceDefinition[] = [
    {
      name: "Conduit Divin",
      icon: <Cross />,
      ressourceName: "channelDivinity",
      total: CLERIC_CHANNEL_DIVINITY_PER_LEVEL[character.level],
      condition: character.className === Classes.CLERIC,
    },
    {
      name: "Prêtre de guerre",
      icon: <Gavel />,
      ressourceName: "warPriest",
      total: Math.max(1, getModifier(character.wisdom)),
      condition:
        character.className === Classes.CLERIC &&
        character.subclassName === Subclasses.WAR_DOMAIN &&
        character.level >= 3,
    },
    {
      name: "Intervention Divine",
      icon: <Sparkles />,
      ressourceName: "divineIntervention",
      total: 1,
      condition: character.className === Classes.CLERIC && character.level >= 10,
    },
  ];
  const wizard: RessourceDefinition[] = [
    {
      name: "Restauration",
      icon: <CopyCheck />,
      ressourceName: "magicRestoration",
      total: Math.ceil(character.level / 2),
      condition: character.className === Classes.WIZARD,
    },
  ];
  const druid: RessourceDefinition[] = [
    {
      name: "Forme sauvage",
      icon: <PawPrint />,
      ressourceName: "wildShape",
      total: DRUID_WILD_SHAPE_PER_LEVEL[character.level],
      condition: character.className === Classes.DRUID && character.level >= 2,
    },
    {
      name: "Regain sauvage",
      icon: <RefreshCcw />,
      ressourceName: "wildResurgence",
      total: 1,
      condition: character.className === Classes.DRUID && character.level >= 5,
    },
    {
      name: "Mage de nature",
      icon: <RefreshCcwDot />,
      ressourceName: "natureMagician",
      total: 1,
      condition: character.className === Classes.DRUID && character.level >= 20,
    },
    {
      name: "Carte Stellaire",
      icon: <Star />,
      ressourceName: "starMap",
      total: Math.max(1, getModifier(character.wisdom)),
      condition:
        character.className === Classes.DRUID &&
        character.subclassName === Subclasses.CIRCLE_OF_THE_STARS &&
        character.level >= 3,
    },
    {
      name: "Présage cosmique",
      icon: <Eye />,
      ressourceName: "cosmicOmen",
      total: Math.max(1, getModifier(character.wisdom)),
      condition:
        character.className === Classes.DRUID &&
        character.subclassName === Subclasses.CIRCLE_OF_THE_STARS &&
        character.level >= 6,
    },
  ];
  const fighter: RessourceDefinition[] = [
    {
      name: "Second souffle",
      icon: <HeartPlus />,
      ressourceName: "secondWind",
      total: FIGHTER_SECOND_WIND_PER_LEVEL[character.level],
      condition: character.className === Classes.FIGHTER,
    },
    {
      name: "Fougue",
      icon: <SwordIcon />,
      ressourceName: "actionSurge",
      total: FIGHTER_ACTION_SURGE_PER_LEVEL[character.level],
      condition: character.className === Classes.FIGHTER && character.level >= 2,
    },
    {
      name: "Dés de supériorité",
      icon: <Dice3Icon />,
      ressourceName: "superiorityDice",
      total: FIGHTER_WAR_MASTER_SUPERIORITY_DICE_PER_LEVEL[character.level],
      condition:
        character.className === Classes.FIGHTER &&
        character.subclassName === Subclasses.BATTLE_MASTER &&
        character.level >= 3,
    },
    {
      name: "Observation de l'ennemi",
      icon: <Eye />,
      ressourceName: "observeEnemy",
      total: 1,
      condition:
        character.className === Classes.FIGHTER &&
        character.subclassName === Subclasses.BATTLE_MASTER &&
        character.level >= 7,
    },
    {
      name: "Inflexible",
      icon: <ShieldPlus />,
      ressourceName: "unyielding",
      total: FIGHTER_UNYIELDING_PER_LEVEL[character.level],
      condition: character.className === Classes.FIGHTER && character.level >= 9,
    },
  ];
  const paladin: RessourceDefinition[] = [
    {
      name: "Imposition des mains",
      icon: <Handshake />,
      ressourceName: "layOfHands",
      total: character.level * 5,
      condition: character.className === Classes.PALADIN,
    },
    {
      name: "Conduit divin",
      icon: <Cross />,
      ressourceName: "divineConduit",
      total: character.level >= 11 ? 3 : 2,
      condition: character.className === Classes.PALADIN && character.level >= 3,
    },
  ];
  const bard: RessourceDefinition[] = [
    {
      name: "Inspiration bardique",
      icon: <Music />,
      ressourceName: "bardicInspiration",
      total: Math.max(1, getModifier(character.charisma)),
      condition: character.className === Classes.BARD,
    },
  ];
  const barbarian: RessourceDefinition[] = [
    {
      name: "Rage",
      icon: <Angry />,
      ressourceName: "rage",
      total: BARBARIAN_RAGES_PER_LEVEL[character.level],
      condition: character.className === Classes.BARBARIAN,
    },
    {
      /* Regain all rages when rolling initiative, once per long rest */
      name: "Rage persistante",
      icon: <Hourglass />,
      ressourceName: "persistentRage",
      total: 1,
      condition: character.className === Classes.BARBARIAN && character.level >= 15,
    },
    {
      name: "Présence intimidante",
      icon: <Skull />,
      ressourceName: "intimidatingPresence",
      total: 1,
      condition:
        character.className === Classes.BARBARIAN &&
        character.subclassName === Subclasses.PATH_OF_THE_BERSERKER &&
        character.level >= 14,
    },
    {
      name: "Guerrier des dieux",
      icon: <HeartPulse />,
      ressourceName: "warriorOfTheGods",
      total: BARBARIAN_ZEALOT_WARRIOR_OF_THE_GODS_PER_LEVEL[character.level],
      condition:
        character.className === Classes.BARBARIAN &&
        character.subclassName === Subclasses.PATH_OF_THE_ZEALOT &&
        character.level >= 3,
    },
    {
      name: "Présence zélée",
      icon: <Megaphone />,
      ressourceName: "zealousPresence",
      total: 1,
      condition:
        character.className === Classes.BARBARIAN &&
        character.subclassName === Subclasses.PATH_OF_THE_ZEALOT &&
        character.level >= 10,
    },
    {
      name: "Rage des dieux",
      icon: <Sun />,
      ressourceName: "rageOfTheGods",
      total: 1,
      condition:
        character.className === Classes.BARBARIAN &&
        character.subclassName === Subclasses.PATH_OF_THE_ZEALOT &&
        character.level >= 14,
    },
  ];
  const warlock: RessourceDefinition[] = [
    {
      /* Regain up to half the max pact slots (round up), once per long rest */
      name: "Astuce magique",
      icon: <WandSparkles />,
      ressourceName: "magicalCunning",
      total: 1,
      condition: character.className === Classes.WARLOCK && character.level >= 2,
    },
    {
      /* Free Misty Step casts */
      name: "Pas féeriques",
      icon: <Footprints />,
      ressourceName: "stepsOfTheFey",
      total: Math.max(1, getModifier(character.charisma)),
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_ARCHFEY &&
        character.level >= 3,
    },
    {
      /* Can also be restored by expending a pact slot */
      name: "Défenses envoûtantes",
      icon: <ShieldHalf />,
      ressourceName: "beguilingDefenses",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_ARCHFEY &&
        character.level >= 10,
    },
    {
      /* Pool of d6 */
      name: "Lumière guérisseuse",
      icon: <SunMedium />,
      ressourceName: "healingLight",
      total: character.level + 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_CELESTIAL &&
        character.level >= 3,
    },
    {
      name: "Vengeance ardente",
      icon: <Zap />,
      ressourceName: "searingVengeance",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_CELESTIAL &&
        character.level >= 14,
    },
    {
      /* +1d10 to an ability check or saving throw */
      name: "Chance du Ténébreux",
      icon: <Dices />,
      ressourceName: "darkOnesOwnLuck",
      total: Math.max(1, getModifier(character.charisma)),
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_FIEND &&
        character.level >= 6,
    },
    {
      /* Can also be restored by expending a pact slot */
      name: "Traversée des Enfers",
      icon: <FlameKindling />,
      ressourceName: "hurlThroughHell",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_FIEND &&
        character.level >= 14,
    },
    {
      /* Short or long rest; can also be restored by expending a pact slot */
      name: "Combattant clairvoyant",
      icon: <ScanEye />,
      ressourceName: "clairvoyantCombatant",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.THE_GREAT_OLD_ONE &&
        character.level >= 6,
    },
    {
      /* Reaction: impose Disadvantage on a spell's saving throw */
      name: "Perspicacité du tisseur",
      icon: <Spool />,
      ressourceName: "threadreadersInsight",
      total: Math.max(1, getModifier(character.charisma)),
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.OOTDL_THE_FATES &&
        character.level >= 3,
    },
    {
      /* 1d20 rolled at the end of a rest, replaces a D20 Test; lost on the next
         rest. A pact slot can be expended for a new roll if none is left */
      name: "Prédiction du destin",
      icon: <Dice5 />,
      ressourceName: "fatesForetelling",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.OOTDL_THE_FATES &&
        character.level >= 6,
    },
    {
      /* Regain a pact slot when reducing an enemy to 0 HP */
      name: "Trancher le fil",
      icon: <Scissors />,
      ressourceName: "severTheThread",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.OOTDL_THE_FATES &&
        character.level >= 10,
    },
    {
      /* Can also be restored by expending a pact slot */
      name: "Destins entremêlés",
      icon: <Link2 />,
      ressourceName: "tangledFate",
      total: 1,
      condition:
        character.className === Classes.WARLOCK &&
        character.subclassName === Subclasses.OOTDL_THE_FATES &&
        character.level >= 14,
    },
  ];

  const buildRessourceArray = (ressources: RessourceDefinition[]) => {
    return reduce(
      ressources,
      (
        characterRessources: DisplayRessource[],
        { condition, total, ressourceName, icon, name },
        index,
      ) => {
        if (condition === undefined || condition) {
          const useRessource = getSpecificRessource({
            ressourceName,
            total,
            index,
          });
          return [...characterRessources, { name, icon, useRessource, ressourceName }];
        }
        return characterRessources;
      },
      [],
    );
  };

  const characterRessources = sortBy(
    buildRessourceArray([
      ...general,
      ...feats,
      ...aasimar,
      ...goliath,
      ...dragonborn,
      ...sorcerer,
      ...rogue,
      ...ranger,
      ...monk,
      ...cleric,
      ...wizard,
      ...druid,
      ...fighter,
      ...paladin,
      ...bard,
      ...barbarian,
      ...warlock,
    ]),
    ({ useRessource }) => useRessource[0].order,
  );

  const displayedRessources = filter(
    characterRessources,
    ({ useRessource }) => useRessource[0].isEnabled,
  );

  // The short rest button is only worth showing if the character owns at least
  // one ressource a short rest actually restores — or, for pact magic casters,
  // spell slots to get back.
  const canShortRest =
    characterRessources.some(({ ressourceName }) => shortRestReset[ressourceName]) ||
    sorceryRestoration.isAvailable ||
    restoresSpellSlotsOnShortRest;

  return {
    ressources: {
      longRest,
      shortRest,
      sortRessources,
      displayedRessources,
      characterRessources,
      canShortRest,
      sorceryRestoration,
      restoresSpellSlotsOnShortRest,
    },
    spellsSlots,
  };
}
