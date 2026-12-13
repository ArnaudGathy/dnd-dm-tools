import { Creature } from "@/types/types";

export const localCreatures: Record<string, Creature> = {
  pterafolk: {
    name: "Ptérosaurien",
    id: "_pterafolk",
    fiveETools: { name: "Pterafolk", source: "ToA" },
    type: "Monstrosity",
    size: "Large",
    alignment: "Neutral Evil",
    challengeRating: 1,
    armorClass: 13,
    hitPoints: "31",
    speed: {
      walk: "9 m",
      fly: "15 m",
    },
    abilities: {
      strength: 15,
      dexterity: 13,
      constitution: 12,
      intelligence: 9,
      wisdom: 10,
      charisma: 11,
    },
    skills: {
      perception: "+2",
      survival: "+2",
    },
    languages: ["Common"],
    senses: {
      passivePerception: 12,
    },
    traits: [
      {
        name: "Terror Dive",
        description:
          "Piqué en vol d'au moins 9m de haut, attaque au javelin, cause l'effet frightened si touché.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description: "Soit 3 attaques: morsure + 2 griffes. Soit 2 attaques au javelin (piqué)",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "7 (2d4 + 2) piercing damage.",
      },
      {
        name: "Griffes",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) slashing damage.",
      },
      {
        name: "Javelin",
        type: "Melee or Ranged",
        modifier: "+4",
        reach: "1.5 m",
        hit: "9 (2d6 + 2) piercing damage.",
      },
    ],
  },
  "batiri-battle-stack": {
    name: "Totem de guerre Batiri",
    id: "_batiri-battle-stack",
    type: "Fey (Goblinoid)",
    size: "Small",
    alignment: "Chaotic Neutral",
    armorClass: "15",
    hitPoints: "40 (3d6)",
    challengeRating: 0.25,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 8,
      dexterity: 15,
      constitution: 10,
      intelligence: 10,
      wisdom: 8,
      charisma: 8,
    },
    savingThrows: {
      strength: "-1",
      dexterity: "+2",
      wisdom: "-1",
      charisma: "-1",
    },
    skills: {
      stealth: "+6",
    },
    languages: ["common", "goblin"],
    senses: {
      darkvision: "18 m",
      passivePerception: 9,
    },
    traits: [
      {
        name: "Totem Batiri",
        description:
          "Sous forme de totem, bénéficie de 2 attaques, l'avantage aux jets d'attaques ainsi que +1d4 dégats.",
      },
      {
        name: "Mort",
        description:
          "Tous les 10 pv perdus, un gobelins du totelm meurt. JdS DEX 10 ou s'éffondre (tous les gobelins à terre). Une action est requise pour reformer le totem",
      },
    ],
    actions: [
      {
        name: "Lance",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "(1d6+1d4+2) Avantage + double attaque",
      },
    ],
    bonusActions: [
      {
        name: "Nimble Escape",
        description: "The goblin takes the Disengage or Hide action.",
      },
    ],
  },
  deinonychus: {
    name: "Deinonychus",
    id: "_deinonychus",
    fiveETools: { name: "Deinonychus", source: "VGM" },
    type: "Beast",
    size: "Medium",
    alignment: "Unaligned",
    challengeRating: 1,
    armorClass: 13,
    hitPoints: "26 (4d8 + 8)",
    speed: {
      walk: "12 m",
    },
    abilities: {
      strength: 15,
      dexterity: 15,
      constitution: 14,
      intelligence: 4,
      wisdom: 12,
      charisma: 6,
    },
    skills: {
      perception: "+3",
    },
    senses: {
      passivePerception: 13,
    },
    traits: [
      {
        name: "Pounce",
        description:
          "S'il se déplace au moins 4 case en ligne droite avant d'attaquer, la cible JdS FOR 12 ou tombe prone et subit une morsure action bonus.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description:
          "The deinonychus makes three attacks: one with its bite and two with its claws.",
      },
      {
        name: "Bite",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d8 + 2) piercing damage.",
      },
      {
        name: "Claw",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d8 + 2) slashing damage.",
      },
    ],
    bonusActions: [
      {
        name: "Bite",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d8 + 2) piercing damage.",
      },
    ],
  },
  "assassin-vine": {
    name: "Lianes assassines",
    id: "_assassin-vine",
    fiveETools: { name: "Assassin Vine", source: "ToA" },
    type: "Plant",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 13,
    hitPoints: "85 (10d10 + 30)",
    speed: { walk: "1.5 m", climb: "1.5 m" },
    challengeRating: 3,
    abilities: {
      strength: 18,
      dexterity: 10,
      constitution: 16,
      intelligence: 1,
      wisdom: 10,
      charisma: 1,
    },
    resistances: ["Givre", "Feu"],
    immunities: ["Aveuglée", "Assourdie", "Fatiguée", "Au sol"],
    senses: { blindSight: "9 m", passivePerception: 10 },
    traits: [
      {
        name: "Fausse apparence",
        description: "Indétectable tant qu'elle ne bouge pas.",
      },
    ],
    actions: [
      {
        name: "Constriction",
        type: "Melee",
        modifier: "+6",
        reach: "6 m",
        hit: "11 (2d6 + 4) bludgeoning damage, et cible saisie (DD 14) + entravée. Cible 6d6 poison au début de son tour + action pour se libérer (DD 14). 1 cible à la fois.",
      },
      {
        name: "Lianes enchevêtrées",
        description:
          "Créer zone de terrain difficile carrée de 3 cases de côté dans une portée de 6 cases. JdS FOR 13 ou entravée lors de l'apparition. Action Athlétisme DD 13 pour se libérer. 1 zone à la fois",
      },
    ],
  },
  almiraj: {
    name: "Almiraj",
    id: "_almiraj",
    fiveETools: { name: "Almiraj", source: "ToA" },
    type: "Bête",
    size: "Small",
    alignment: "Non aligné",
    armorClass: 13,
    hitPoints: "3 (1d6)",
    speed: {
      walk: "15 m",
    },
    challengeRating: 0,
    abilities: {
      strength: 2,
      dexterity: 16,
      constitution: 10,
      intelligence: 2,
      wisdom: 14,
      charisma: 10,
    },
    skills: {
      stealth: "+5",
      perception: "+4",
    },
    senses: {
      darkvision: "9 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Sens aiguisés",
        description:
          "L’almiraj est avantagé sur les tests de perception basés sur la vue ou l’ouïe.",
      },
    ],
    actions: [
      {
        name: "Corne",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "5 (1d4 + 3) dégâts perforants.",
      },
    ],
  },
  vorn: {
    name: "Vorn",
    id: "_vorn",
    type: "Artificiel",
    size: "Large",
    alignment: "Unaligned",
    armorClass: 17,
    hitPoints: "62",
    challengeRating: 7,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 18,
      dexterity: 8,
      constitution: 18,
      intelligence: 7,
      wisdom: 10,
      charisma: 3,
    },
    savingThrows: {
      strength: "+4",
      dexterity: "-1",
      constitution: "+4",
      intelligence: "-2",
      charisma: "-4",
    },
    immunities: ["poison", "charmé", "fatigue", "Apeuré", "paralysé", "pétrifié", "Empoisonné"],
    languages: ["Comprends les commandes dans n'importe quelle langue, mais ne parle pas."],
    senses: {
      blindSight: "3 m",
      darkvision: "18 m",
      passivePerception: 10,
    },
    traits: [
      {
        name: "Lié",
        description:
          "Le gardien est lié magiquement à une Amulette en Adamantium portant son nom. Tant que le gardien et l’amulette se trouvent sur le même plan d’existence, le porteur de l’amulette peut appeler télépathiquement le gardien pour qu’il le rejoigne, et le gardien connaît alors la distance et la direction de l’amulette. Si le gardien se trouve à moins de 12 cases du porteur de l’amulette, la moitié des dégâts subis par ce dernier (arrondie à l’unité supérieure) est transférée au gardien.",
      },
      {
        name: "Stockage de sorts",
        description:
          "Un lanceur de sorts qui porte l’amulette du gardien peut faire en sorte que le gardien stocke un sort de niveau 4 ou inférieur. Pour ce faire, le porteur doit lancer le sort sur le gardien alors qu’il se trouve à 1 case de lui. Le sort n’a alors aucun effet, mais il est stocké à l’intérieur du gardien. Tout sort précédemment stocké est perdu lorsqu’un nouveau sort est enregistré. Le gardien peut lancer le sort stocké en utilisant tous les paramètres définis par le lanceur de sorts d’origine, sans nécessiter de composantes matérielles et en utilisant la caractéristique d’incantation du lanceur. Le sort stocké est ensuite perdu.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "Le gardien fait deux attaques de Poing.",
      },
      {
        name: "Poing",
        type: "Melee",
        modifier: "+5",
        reach: "3 m",
        hit: "7 (1d6 cont. + 1d6 force + 4)",
      },
    ],
    reactions: [
      {
        name: "Protection",
        description:
          "Déclencheur : Un jet d’attaque touche le porteur de l’amulette du gardien alors que celui-ci se trouve à 1 case du gardien. Réponse : Le porteur bénéficie d’un bonus de +2 à la CA, y compris contre l’attaque initiale, ce qui peut la faire échouer. Ce bonus dure jusqu’au début du prochain tour du gardien.",
      },
    ],
  },
  "yellow-musk-creeper": {
    name: "Lierre musqué",
    id: "_yellow-musk-creeper",
    fiveETools: { name: "Yellow Musk Creeper", source: "ToA" },
    type: "Plant",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 8,
    hitPoints: "70 (11d8 + 11)",
    speed: { walk: "1.5 m", climb: "1.5 m" },
    challengeRating: 2,
    abilities: {
      strength: 12,
      dexterity: 3,
      constitution: 12,
      intelligence: 1,
      wisdom: 10,
      charisma: 3,
    },
    immunities: ["blinded", "deafened", "exhaustion", "prone"],
    senses: { blindSight: "9 m", passivePerception: 10 },
    traits: [
      {
        name: "Fausse apparence",
        description: "Indétectable tant qu'elle ne bouge pas.",
      },
      {
        name: "Régénération",
        description:
          "+10 pv au début du tour, sauf si sa subit dégâts feu, nécro ou radiant lors du tour. Meurt uniquement au début de son tour, si ne régénère pas.",
      },
    ],
    actions: [
      {
        name: "Toucher",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "13 (3d8) psi. Si la cible tombe a 0 PV, +1 jet de mort et implanté un bulbe. Animation après 24h.",
      },
      {
        name: "Musc jaune (3/j)",
        description:
          "Rayon de 6 cases, humanoïde JdS SAG 13 ou charmé (ne pas agir, et avancer vers la plante). Relancer le JdS à la fin du tour.",
      },
    ],
  },
  "yellow-musk-zombie": {
    name: "Zombie musqué",
    id: "_yellow-musk-zombie",
    fiveETools: { name: "Yellow Musk Zombie", source: "ToA" },
    type: "Undead",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 9,
    hitPoints: "33 (6d8 + 6)",
    speed: { walk: "6 m" },
    challengeRating: 0.5,
    abilities: {
      strength: 13,
      dexterity: 9,
      constitution: 12,
      intelligence: 1,
      wisdom: 6,
      charisma: 3,
    },
    immunities: ["charmed", "exhaustion"],
    senses: { blindSight: "9 m", passivePerception: 8 },
    traits: [
      {
        name: "Robustess de la non-vie",
        description:
          "A 0 PV : JdS CON DD 5 + dégâts subits, sauf si dégâts de feu ou critique. Si réussi, revient à 1 PV.",
      },
    ],
    actions: [
      {
        name: "Coup",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "5 (1d10 + 2) bludgeoning damage.",
      },
    ],
  },
  mantrap: {
    name: "Attrape-homme",
    id: "_mantrap",
    fiveETools: { name: "Mantrap", source: "ToA" },
    type: "Plant",
    size: "Large",
    alignment: "Unaligned",
    armorClass: 12,
    hitPoints: "45 (7d10 + 7)",
    speed: { walk: "1.5 m" },
    challengeRating: 1,
    abilities: {
      strength: 15,
      dexterity: 14,
      constitution: 12,
      intelligence: 1,
      wisdom: 10,
      charisma: 2,
    },
    immunities: ["blinded", "deafened", "exhaustion", "prone"],
    senses: { tremorsense: "9 m", passivePerception: 10 },
    traits: [
      {
        name: "Fausse apparence",
        description: "Indétectable tant qu'elle ne bouge pas.",
      },
    ],
    actions: [
      {
        name: "Engloutir",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "Si touché piégé dans la bouche, aveuglé et entravé. Abri total de l'exérieur. Subit 4d6 dégâts acide début chaque tour. Libération à la mort",
      },
    ],
    reactions: [
      {
        name: "Pollen attractif (1/j)",
        description:
          "Rayon de 6 cases, humanoïde JdS SAG 13 ou charmé (ne pas agir, et avancer vers la plante). Relancer le JdS à la fin du tour.",
      },
    ],
  },
  zalkore: {
    name: "Zalkoré",
    id: "_zalkore",
    fiveETools: { name: "Zalkoré", source: "ToA" },
    type: "Monstrosity",
    size: "Medium",
    alignment: "Lawful Evil",
    armorClass: "15",
    hitPoints: "127 (17d8 + 51)",
    challengeRating: 6,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 10,
      dexterity: 17,
      constitution: 16,
      intelligence: 12,
      wisdom: 13,
      charisma: 15,
    },
    savingThrows: {
      dexterity: "+3",
      constitution: "+3",
      intelligence: "+1",
      wisdom: "+4",
      charisma: "+2",
    },
    skills: {
      deception: "+5",
      perception: "+4",
      stealth: "+6",
    },
    languages: ["common plus one other language"],
    senses: {
      darkvision: "45 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Esprit de Thiru-taya",
        description: "A 50% PV (63). Invoque l'esprit de Thiru-taya (active sa réaction)",
      },
    ],
    actions: [
      {
        name: "Attaque multiples",
        description: "2 griffes et 1 serpent OU 3 rayons",
      },
      {
        name: "Griffe",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "(2d6 + 3) tranchants.",
      },
      {
        name: "Chevelure serpents",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "(1d4 tranchants + 4d6 poison + 3)",
      },
      {
        name: "Rayon empoisonné",
        reach: "45 m",
        type: "Distance",
        modifier: "+6",
        hit: "(2d8 + 2) poison",
      },
    ],
    bonusActions: [
      {
        name: "Regard pétrifiant (5–6)",
        description:
          "Cone de 6 cases. JdS CON 13 ou restrained. Relancer JdS à la fin du tour si tjs restrained et devenir Petrified",
      },
    ],
    reactions: [
      {
        name: "Riposte (100%)",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "(1d8 + 3) force",
      },
      {
        name: "Riposte (50%)",
        type: "Melee",
        modifier: "+6",
        reach: "4.5 m",
        hit: "(2d8 + 6) force",
      },
    ],
    behavior:
      "Réaction Thiru > Regard > 2x Griffe + 1x serpent si melee > 3x Rayons si personne en melee",
  },
  eblis: {
    name: "Eblis",
    id: "_eblis",
    fiveETools: { name: "Eblis", source: "ToA" },
    type: "Monstrosity",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 14,
    hitPoints: "36 (4d10 + 4)",
    speed: { walk: "9 m", fly: "12 m" },
    challengeRating: 1,
    abilities: {
      strength: 11,
      dexterity: 16,
      constitution: 12,
      intelligence: 12,
      wisdom: 14,
      charisma: 11,
    },
    skills: { perception: "+4" },
    senses: { passivePerception: 14 },
    languages: ["Auran", "Common"],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x bec",
      },
      {
        name: "Beak",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "5 (1d6 + 3) piercing damage.",
      },
    ],
    spellStats: {
      attackMod: 3,
      spellDC: 12,
      slots: {
        "2": 1,
        "3": 1,
      },
    },
    spells: [
      {
        id: "blur",
        summary: "Désavantage des attaques adverses (concentration, 1m)",
      },
      {
        id: "hypnotic-pattern",
        summary: "Cube. JdS SAG 12 charmé. Incapacité + 0 Vit. Subir dmg ou aider",
      },
    ],
    behavior: "Flou si attaqué > Motif sur qq personnes > 2x Bec",
  },
  "meme-poupou": {
    name: "Mémé Pou'pou",
    id: "_green-hag",
    type: "Fey",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: "17",
    hitPoints: "82 (11d8 + 33)",
    challengeRating: 3,
    speed: {
      walk: "9 m",
      swim: "9 m",
    },
    abilities: {
      strength: 18,
      dexterity: 12,
      constitution: 16,
      intelligence: 13,
      wisdom: 14,
      charisma: 14,
    },
    savingThrows: {
      strength: "+4",
      dexterity: "+1",
      constitution: "+3",
      intelligence: "+1",
      wisdom: "+2",
      charisma: "+2",
    },
    skills: {
      arcana: "+5",
      deception: "+4",
      perception: "+4",
      stealth: "+3",
    },
    languages: ["common", "elvish", "sylvan"],
    senses: {
      darkvision: "18 m",
      passivePerception: 14,
    },
    actions: [
      {
        name: "Lancer ingrédient",
        description:
          "Ajoute un ingrédient au chaudron via sa main de mage. Peut utiliser invisibilité pour le faire elle même.",
      },
      {
        name: "Attaques multiples",
        description: "3x griffe",
      },
      {
        name: "Griffe",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "8 (1d8 tranchant + 1d6 poison + 4)",
      },
    ],
    spellStats: {
      attackMod: 4,
      spellDC: 12,
      slots: {
        "1": Infinity,
      },
    },
    spells: [
      {
        id: "mage-hand",
        summary: "Déplacement 6 case via une action",
      },
      {
        id: "invisibility",
        summary: "Invisible jusqu'à attaquer (concentration, 1h)",
      },
      {
        id: "ray-of-sickness",
        summary: "Attaque (+4) 4d8 poison + empoisonné jusqu'à fin prochain tour",
      },
    ],
    behavior: "Lancer ingrédient main de main > Invisibilité ingrédients > Rayon > 3x griffe",
  },
  "flesh-golem": {
    name: "Flesh Golem",
    id: "_flesh-golem",
    type: "Construct",
    size: "Medium",
    alignment: "Neutral",
    armorClass: "9",
    hitPoints: "127 (15d8 + 60)",
    challengeRating: 5,
    speed: {
      walk: "6m",
    },
    abilities: {
      strength: 19,
      dexterity: 9,
      constitution: 18,
      intelligence: 6,
      wisdom: 10,
      charisma: 5,
    },
    savingThrows: {
      strength: "+4",
      dexterity: "-1",
      constitution: "+4",
      intelligence: "-2",
      charisma: "-3",
    },
    immunities: [
      "lightning",
      "poison",
      "charmed",
      "exhaustion",
      "frightened",
      "paralyzed",
      "petrified",
      "poisoned",
    ],
    vulnerabilities: ["Feu (voir trait)"],
    languages: ["understands common plus one other language but can't speak"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    traits: [
      {
        name: "Aversion au feu",
        description:
          "Si dégats de feu subits, désavantage attaque et caract. jusqu'à la fin de son prochain tour.",
      },
      {
        name: "Berserk",
        description:
          "A partir de 50% PV, 1d6 au début du tour, sur 6 devenir berserk. Attaquer la cible la plus proche. Soigner > 50% ou Persuasion DD 15 pour arrêter.",
      },
      {
        name: "Forme immuable",
        description: "Ne peut pas être transformé",
      },
      {
        name: "Absorption de foudre",
        description: "Soigné par les dégâts de foudre",
      },
      {
        name: "Résistance magique",
        description: "Avantage JdS effets de sorts.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x Claque",
      },
      {
        name: "Claque",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "13 (2d8 cont. + 1d8 foudre + 4)",
      },
      {
        name: "Claque (berserk)",
        type: "Melee",
        modifier: "+7",
        reach: "1.5 m",
        hit: "13 (2d8 cont. + 1d8 foudre + 1d6 + 4)",
      },
    ],
    behavior: "Berserk 50%, feu, avantage JdS. 2x Claque (bonus berserk) ",
  },
  chaudron: {
    name: "Chaudron",
    id: "_chaudron",
    armorClass: 16,
    hitPoints: "50",
    type: "Décor",
    size: "M",
    alignment: "N/A",
    resistances: ["Dégâts physiques (tranchants, perçants, contondants)"],
    speed: {
      walk: "0 m",
    },
    abilities: {
      strength: 10,
      dexterity: -99,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    senses: {
      passivePerception: 0,
    },
    challengeRating: 0,
    traits: [
      {
        name: "Explosion",
        description:
          "Explose au 7ème ingrédient. Touche tout le monde avec un effet de petrification : 2x JdS CON 13 (Restrained + Petrified). Soigne Zalkoré de sa condition de méduse",
      },
      {
        name: "Jaune (Sève)",
        description:
          "Explosion tout le monde dans la pièce JdS CON 14 ou 2d6 dégats d’acide. Sauf le golem qui passe en mode Berserk (+2 toucher, +1d6 dégats) (La sève est très volatile (explosive))",
      },
      {
        name: "Bleu (Pétales)",
        description:
          "Tous les ennemis morts ou inconscients génèrent des feu follets (max 3). Les joueurs au sol reviennent à la conscience avec 1d10 PV. (Utilisé dans les rituels pour aider les âmes à passer dans l’outre-monde)",
      },
      {
        name: "Rouge (Sang)",
        description:
          "Tout sort lancé dans la pièce pendant le tour est relancé sur une cible aléatoire. ( est réputé imiter la magie, parfois de manière imprévisible)",
      },
      {
        name: "Vert (Feuillages)",
        description:
          "Soigne tout le monde dans la pièce sauf le golem 2d6+3. Les joueurs gagnent avantage à leur prochaine attaque unique. (Utilisé dans les potions et sorts de soins)",
      },
      {
        name: "Mauve (Poudre fée)",
        description:
          "Dissipe tous les effets magique et de status : buff, débuffs, poison, maladies, invisibilité, invocations, brise la concentration. (Les anciens druides l’utilisaient pour rompre les enchantements ou purifier les auras corrompues)",
      },
    ],
    actions: [
      {
        name: "Ramasser et jeter",
      },
    ],
    bonusActions: [
      {
        name: "Analyser ingrédient",
        description: "Arcane ou Nature DD 14",
      },
    ],
  },
  "zombie-triceratops": {
    name: "Tricératops Zombie",
    id: "_zombie-triceratops",
    type: "Undead",
    size: "Huge",
    alignment: "Unaligned",
    armorClass: "15",
    hitPoints: "68 (8d12 + 16)",
    speed: { walk: "6 m" },
    challengeRating: 3,
    abilities: {
      strength: 19,
      dexterity: 9,
      constitution: 15,
      intelligence: 2,
      wisdom: 6,
      charisma: 3,
    },
    immunities: ["poison"],
    senses: { darkvision: "18 m", passivePerception: 8 },
    traits: [
      {
        name: "Undead Fortitude",
        description:
          "If damage reduces the zombie to 0 hit points, it must make a Constitution saving throw with a DC of 5 + the damage taken, unless the damage is radiant or from a critical hit. On a success, the zombie drops to 1 hit point instead.",
      },
      {
        name: "Charge",
        description:
          "S'il se déplace d'au moins 4 cases en ligne droite avant d'attaquer, ajoute 2d4 dégâts",
      },
    ],
    actions: [
      {
        name: "Cornes",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "18 (4d6 (+2d4) + 4) dégâts perçants. JdS FOR 14 ou au sol.",
      },
    ],
  },
  treant: {
    name: "Treant",
    id: "_treant",
    type: "Plant",
    size: "Huge",
    alignment: "Chaotic Good",
    armorClass: "16",
    hitPoints: "138 (12d12 + 60)",
    challengeRating: 9,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 23,
      dexterity: 8,
      constitution: 21,
      intelligence: 12,
      wisdom: 16,
      charisma: 12,
    },
    savingThrows: {
      strength: "+6",
      dexterity: "-1",
      constitution: "+5",
      intelligence: "+1",
      wisdom: "+3",
      charisma: "+1",
    },
    vulnerabilities: ["fire"],
    resistances: ["bludgeoning", "piercing"],
    languages: ["common", "druidic", "elvish", "sylvan"],
    senses: {
      passivePerception: 13,
    },
    actions: [
      {
        name: "2x Racines",
        description: "2 cibles, JdS DEX/FOR 14. DD 14 s'échapper. Attaquer : 4 PV, CA 10",
      },
      {
        name: "Ecrasement",
        type: "Melee",
        modifier: "+10",
        reach: "1.5 m",
        hit: "18 (3d6 + 6) dégâts contondant. JdS FOR 14 ou au sol.",
      },
    ],
  },
  "treant-weak-spot": {
    name: "Weak spot",
    id: "_treant-weak-spot",
    type: "Plant",
    size: "Medium",
    alignment: "n/a",
    armorClass: "10",
    hitPoints: "25",
    challengeRating: 0,
    speed: {
      walk: "0 m",
    },
    abilities: {
      strength: 10,
      dexterity: -99,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    vulnerabilities: ["fire"],
    resistances: ["bludgeoning", "piercing"],
    senses: {
      passivePerception: 13,
    },
    actions: [],
  },
  kamadan: {
    name: "Kamadan",
    id: "_kamadan",
    fiveETools: { name: "Kamadan", source: "ToA" },
    type: "Monstrosity",
    size: "Large",
    alignment: "Unaligned",
    armorClass: "13",
    hitPoints: "67 (9d10 + 18)",
    speed: { walk: "9 m" },
    challengeRating: 4,
    abilities: {
      strength: 16,
      dexterity: 16,
      constitution: 14,
      intelligence: 3,
      wisdom: 14,
      charisma: 10,
    },
    skills: {
      perception: "+4",
      stealth: "+7",
    },
    senses: { passivePerception: 14 },
    traits: [
      {
        name: "Keen Smell",
        description: "The kamadan has advantage on Wisdom (Perception) checks that rely on smell.",
      },
      {
        name: "Pounce",
        description:
          "If the kamadan moves at least 6 m straight toward a creature and then hits it with a claw attack on the same turn, the target must succeed on a DC 13 Strength saving throw or be knocked prone. If the target is knocked prone, the kamadan can make two attacks—one with its bite and one with its snakes—as a bonus action.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description:
          "The kamadan makes two attacks: one with its bite or claw and one with its snakes.",
      },
      {
        name: "Bite",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "6 (1d6 + 3) piercing damage.",
      },
      {
        name: "Claw",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "6 (1d6 + 3) slashing damage.",
      },
      {
        name: "Snakes",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "6 (1d6 + 3) piercing damage, and the target must make a DC 12 Constitution saving throw, taking 21 (6d6) poison damage on a failed save, or half as much damage on a successful one.",
      },
      {
        name: "Sleep Breath (Recharge 4–6)",
        description:
          "The kamadan exhales sleep gas in a 9 m cone. Each creature in that area must succeed on a DC 12 Constitution saving throw or fall unconscious for 10 minutes. The effect ends if the creature takes damage or someone uses an action to wake it.",
      },
    ],
  },
  "king-of-feathers": {
    name: "Le roi des plumes",
    id: "_king-of-feathers",
    fiveETools: { name: "King of Feathers", source: "ToA" },
    type: "Monstrosity",
    size: "Huge",
    alignment: "Unaligned",
    armorClass: "13",
    hitPoints: "200 (19d12 + 52)",
    speed: { walk: "15 m" },
    challengeRating: 8,
    abilities: {
      strength: 25,
      dexterity: 10,
      constitution: 19,
      intelligence: 2,
      wisdom: 12,
      charisma: 9,
    },
    skills: { perception: "+4" },
    senses: { passivePerception: 14, trueSight: "18m" },
    traits: [
      {
        name: "Résistance légendaire (3 / jour)",
        description: "Si JdS raté, peut choisir de réussir.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description:
          "1x morsure, 1x queue, sur cibles différentes. Peut remplacer morsure par cri d'invocation",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+10",
        reach: "3 m",
        hit: "33 (4d12 + 7) dégâts perçants. Cible <=M = aggripé DD 17 + restrained. Le dino ne peut plus mordre.",
      },
      {
        name: "Queue",
        type: "Melee",
        modifier: "+10",
        reach: "3 m",
        hit: "20 (3d8 + 7) bludgeoning damage.",
      },
      {
        name: "Cri d'invocation (Recharge 5–6)",
        description: "Invoque 1d4 deinonychus qui joue a son propre tour d'initiative.",
      },
    ],
    bonusActions: [
      {
        name: "Saut éthéré",
        description:
          "Peut passer dans le plan éthéré et en ressortir durant le même tour, dans une distance de 10 cases.",
      },
    ],
  },
  "su-monster": {
    name: "Monstre de Su",
    id: "_su-monster",
    fiveETools: { name: "Su-monster", source: "ToA" },
    type: "Monstrosity",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: 12,
    hitPoints: "27 (5d8 + 5)",
    speed: {
      walk: "9 m",
      climb: "9 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 14,
      dexterity: 15,
      constitution: 12,
      intelligence: 9,
      wisdom: 13,
      charisma: 9,
    },
    skills: {
      athletics: "+6",
      perception: "+3",
    },
    senses: {
      passivePerception: 13,
    },
    actions: [
      {
        name: "Multiattack",
        description: "The su-monster makes two attacks: one with its bite and one with its claws.",
      },
      {
        name: "Bite",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "4 (1d4 + 2) piercing damage.",
      },
      {
        name: "Claws",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "7 (2d4 + 2) slashing damage, or 12 (4d4 + 2) slashing damage if the su-monster is hanging by its tail and all four of its limbs are free.",
      },
      {
        name: "Psychic Crush (Recharge 5–6)",
        description:
          "The su-monster targets one creature it can see within 9 m of it. The target must succeed on a DC 11 Wisdom saving throw or take 17 (5d6) psychic damage and be stunned for 1 minute. The stunned target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.",
      },
    ],
  },
  "la-mort": {
    name: "La mort",
    id: "_la-mort",
    type: "Undead",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: "12",
    hitPoints: "50",
    challengeRating: 1,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 13,
      dexterity: 15,
      constitution: 10,
      intelligence: 7,
      wisdom: 10,
      charisma: 6,
    },
    languages: ["common"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    actions: [
      {
        name: "Foudre",
        type: "Distance",
        modifier: "+5",
        reach: "18 m",
        hit: "9 (2d12) dégâts de foudre. Attache un arc de foudre a la cible qui lui inflige 2d12 au début de son tour.",
      },
    ],
  },
  "le-temps": {
    name: "Le temps",
    id: "_le-temps",
    type: "Undead",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: "10",
    hitPoints: "1",
    challengeRating: 1,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 13,
      dexterity: 15,
      constitution: 10,
      intelligence: 7,
      wisdom: 10,
      charisma: 6,
    },
    languages: ["common"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    actions: [],
  },
  "le-bon": {
    name: "Le bon",
    id: "_le-bon",
    type: "Undead",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: "12",
    hitPoints: "22 (5d8)",
    challengeRating: 1,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 13,
      dexterity: 15,
      constitution: 10,
      intelligence: 7,
      wisdom: 10,
      charisma: 6,
    },
    savingThrows: {
      strength: "+1",
      dexterity: "+2",
      intelligence: "-2",
      charisma: "-2",
    },
    immunities: ["poison", "charmed", "exhaustion", "poisoned"],
    languages: ["common"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    actions: [
      {
        name: "Fou rire de Tasha",
        description: "JdS SAG 15 ou à terre + incapacité. Relancer JdS au début du tour.",
      },
      {
        name: "Multiattack",
        description: "The ghoul makes two Bite attacks.",
      },
      {
        name: "Bite",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) Piercing damage plus 3 (1d6) Necrotic damage.",
      },
      {
        name: "Claw",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "4 (1d4 + 2) Slashing damage. If the target is a creature that isn't an Undead or elf, it is subjected to the following effect. Constitution Saving Throw: DC 10. Failure: The target has the Paralyzed condition until the end of its next turn.",
      },
    ],
  },
  "la-folie": {
    name: "La folie",
    id: "_la-folie",
    type: "Undead",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: "12",
    hitPoints: "100",
    challengeRating: 1,
    speed: {
      walk: "9 m",
    },
    abilities: {
      strength: 13,
      dexterity: 15,
      constitution: 10,
      intelligence: 7,
      wisdom: 10,
      charisma: 6,
    },
    languages: ["common"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    actions: [
      {
        name: "Croc",
        description:
          "Tenter d'attraper la clé, JdS DEX 15 ou 5d8 dégats perçants + main arrachée. Une main squelettique pousse à la place.",
      },
    ],
  },
  "widow-zombie": {
    name: "Zombie (widow)",
    id: "_widow-zombie",
    type: "Undead",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: "8",
    hitPoints: "15 (2d8 + 6)",
    challengeRating: 0.25,
    speed: {
      walk: "6 m",
    },
    abilities: {
      strength: 13,
      dexterity: 6,
      constitution: 16,
      intelligence: 3,
      wisdom: 6,
      charisma: 5,
    },
    savingThrows: {
      strength: "+1",
      dexterity: "-2",
      constitution: "+3",
      intelligence: "-4",
      charisma: "-3",
    },
    immunities: ["poison", "exhaustion", "poisoned"],
    languages: ["understands common plus one other language but can't speak"],
    senses: {
      darkvision: "18 m",
      passivePerception: 8,
    },
    traits: [
      {
        name: "Undead Fortitude",
        description:
          "If damage reduces the zombie to 0 Hit Points, it must make a Constitution saving throw (DC 5 plus the damage taken) unless the damage is Radiant or from a Critical Hit. On a successful save, the zombie drops to 1 Hit Point instead.",
      },
    ],
    actions: [
      {
        name: "Agripper",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "5 (1d8 + 3) Bludgeoning damage. + Agrippé DD15, 3d6+5 au début de chaque tour du zombie.",
      },
    ],
  },
  froghemoth: {
    name: "Crapaudonte",
    id: "_froghemoth",
    fiveETools: { name: "Froghemoth", source: "VGM" },
    type: "Monstrosity",
    size: "Huge",
    alignment: "Unaligned",
    armorClass: "14",
    hitPoints: "204 (16d12 + 80)",
    speed: {
      walk: "9 m",
      swim: "9 m",
    },
    challengeRating: 10,
    abilities: {
      strength: 23,
      dexterity: 13,
      constitution: 20,
      intelligence: 2,
      wisdom: 12,
      charisma: 5,
    },
    savingThrows: {
      strength: "+6",
      dexterity: "+1",
      constitution: "+9",
      intelligence: "-4",
      wisdom: "+5",
      charisma: "-3",
    },
    skills: {
      perception: "+9",
      stealth: "+5",
    },
    resistances: ["fire", "lightning"],
    senses: {
      darkvision: "18 m",
      passivePerception: 19,
    },
    traits: [
      {
        name: "Vulnérabilité à la foudre",
        description:
          "Lors de dégats de foudre subits : moitié vitesse, -2 CA et JdS DEX, pas de réactions ou multiattack, action ou bonus action (pas les 2) au prochain tour.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description: "2x tentacules + 1 fois morsure ou langue.",
      },
      {
        name: "Tentacule x4",
        type: "Melee",
        modifier: "+10",
        reach: "6 m",
        hit: "19 (3d8 + 6) dégâts contondants, et la cible est aggripée (DD16) si <= TG. 1 cible par tentacule",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+10",
        reach: "1.5 m",
        hit: "22 (3d10 + 6) dégâts perçants, avalée si <=M => Aveuglé et restreint, abri total, 3d6 dégats d'acide au début du tour du Crapaudonte. 2 Créatures max. Si subit >=20 dégats depuis l'intérieur JdS CON 20 ou recracher toutes les cibles, au sol dans les 2 cases autours.",
      },
      {
        name: "Langue",
        description:
          "Cible <=M à 4 cases max. JdS FOR 18 ou attirée au CaC into attaque morsure en action bonus.",
      },
    ],
  },
  "clay-gladitator": {
    name: "Gladiateur d'argile",
    id: "_clay-gladitator",
    fiveETools: { name: "Clay Gladiator", source: "ToA" },
    type: "Articial",
    size: "Medium",
    challengeRating: 5,
    alignment: "Neutral",
    armorClass: "17",
    hitPoints: "112 (15d8 + 45)",
    immunities: ["poison", "charmed", "frightened"],
    speed: {
      walk: "9 m",
      climb: "9 m",
    },
    abilities: {
      strength: 18,
      dexterity: 15,
      constitution: 16,
      intelligence: 10,
      wisdom: 12,
      charisma: 15,
    },
    savingThrows: {
      wisdom: "+4",
      charisma: "+2",
      strength: "+7",
      dexterity: "+5",
      constitution: "+6",
    },
    skills: {
      athletics: "+10",
      performance: "+5",
    },
    languages: ["Aucune"],
    senses: {
      passivePerception: 11,
    },
    traits: [
      {
        name: "Escalade",
        description:
          "Peut grimper sur n'importe quelle surface rugueuse, y compris les murs et les plafonds, sans avoir besoin de faire un test d'athlétisme.",
      },
      {
        name: "Lance intégrée",
        description: "Ne peut pas être désarmé",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description: "3x lance OU 2x lance + 1 coup de bouclier",
      },
      {
        name: "Lance",
        type: "Melee",
        modifier: "+7",
        reach: "1.5 m",
        hit: "11 (2d6 + 4) Piercing damage.",
      },
      {
        name: "Coup de bouclier",
        description: "JdS FOR 15 ou 2d4 + 4 dégâts contondants. Si <= M état au sol.",
      },
    ],
    reactions: [
      {
        name: "Parade",
        description: "Attaqué au corps à corps, +3 au CA et peut faire rater.",
      },
    ],
  },
  vegepygmy: {
    name: "Végépygmé",
    id: "_vegepygmy",
    fiveETools: { name: "Vegepygmy", source: "VGM" },
    type: "Plant",
    size: "Small",
    alignment: "Neutral",
    armorClass: "13",
    hitPoints: "9 (2d6 + 2)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 0.25,
    abilities: {
      strength: 7,
      dexterity: 14,
      constitution: 13,
      intelligence: 6,
      wisdom: 11,
      charisma: 7,
    },
    savingThrows: {
      strength: "-2",
      dexterity: "+2",
      constitution: "+1",
      intelligence: "-2",
      wisdom: "+0",
      charisma: "-2",
    },
    skills: {
      perception: "+2",
      stealth: "+4",
    },
    resistances: ["lightning", "piercing"],
    senses: {
      darkvision: "18 m",
      passivePerception: 12,
    },
    languages: ["Vegepygmy"],
    traits: [
      {
        name: "Plant Camouflage",
        description:
          "The vegepygmy has advantage on Dexterity (Stealth) checks it makes in any terrain with ample obscuring plant life.",
      },
      {
        name: "Regeneration",
        description:
          "Regen 3 PV au début du tour. Stoppé par dégats Givre, feu ou nécrotique, ne fonctionne pas au prochain tour. Meurt seulement si pas de regen au début de son tour.",
      },
    ],
    actions: [
      {
        name: "Griffes",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) slashing damage.",
      },
      {
        name: "Lance pierre",
        type: "Ranged",
        modifier: "+4",
        reach: "9/36 m",
        hit: "4 (1d4 + 2) bludgeoning damage.",
      },
    ],
  },
  "vegepygmy-chief": {
    name: "Chef végépygmé",
    id: "_vegepygmy-chief",
    fiveETools: { name: "Vegepygmy Chief", source: "VGM" },
    type: "Plant",
    size: "Small",
    alignment: "Neutral",
    armorClass: "14",
    hitPoints: "33 (6d6 + 12)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 2,
    abilities: {
      strength: 14,
      dexterity: 14,
      constitution: 14,
      intelligence: 7,
      wisdom: 12,
      charisma: 9,
    },
    savingThrows: {
      strength: "+2",
      dexterity: "+2",
      constitution: "+2",
      intelligence: "-2",
      wisdom: "+1",
      charisma: "-1",
    },
    skills: {
      perception: "+3",
      stealth: "+4",
    },
    resistances: ["lightning", "piercing"],
    senses: {
      darkvision: "18 m",
      passivePerception: 13,
    },
    languages: ["Vegepygmy"],
    traits: [
      {
        name: "Plant Camouflage",
        description:
          "The vegepygmy has advantage on Dexterity (Stealth) checks it makes in any terrain with ample obscuring plant life.",
      },
      {
        name: "Regeneration",
        description:
          "Regen 5 PV au début du tour. Stoppé par dégats Givre, feu ou nécrotique, ne fonctionne pas au prochain tour. Meurt seulement si pas de regen au début de son tour.",
      },
    ],
    actions: [
      {
        name: "Multiattack",
        description: "2x giffes OU 2x lance.",
      },
      {
        name: "Griffes",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) slashing –damage.",
      },
      {
        name: "Lance",
        type: "Melee or Ranged",
        modifier: "+4",
        reach: "1.5 m ou distance 6/18 m",
        hit: "5 (1d8 + 2) piercing damage",
      },
      {
        name: "Spores (1/jour)",
        description:
          "Nuage de 4.5m de rayon. JdS CON 12 ou empoisonné : 2d8 dégâts poison au début de chaque tour. Relancer JdS à la fin de chaque tour pour finir l'effet.",
      },
    ],
  },
  "vegepygmy-thorny": {
    name: "Végépygmé épineux",
    id: "_vegepygmy-thorny",
    fiveETools: { name: "Thorny", source: "VGM" },
    type: "Plant",
    size: "Medium",
    alignment: "Neutral",
    armorClass: "14",
    hitPoints: "27 (5d8 + 5)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 13,
      dexterity: 12,
      constitution: 13,
      intelligence: 2,
      wisdom: 10,
      charisma: 6,
    },
    savingThrows: {
      strength: "+1",
      dexterity: "+1",
      constitution: "+1",
      intelligence: "-4",
      wisdom: "+0",
      charisma: "-2",
    },
    skills: {
      perception: "+4",
      stealth: "+3",
    },
    resistances: ["lightning", "piercing"],
    senses: {
      darkvision: "18 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Plant Camouflage",
        description:
          "The thorny has advantage on Dexterity (Stealth) checks it makes in any terrain with ample obscuring plant life.",
      },
      {
        name: "Regeneration",
        description:
          "Regen 5 PV au début du tour. Stoppé par dégats Givre, feu ou nécrotique, ne fonctionne pas au prochain tour. Meurt seulement si pas de regen au début de son tour.",
      },
    ],
    actions: [
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "8 (2d6 + 1) piercing damage.",
      },
    ],
    reactions: [
      {
        name: "Corps épineux",
        description: "Inflige 1d6 dégâts aux créature en saisie",
      },
    ],
  },
  jaculi: {
    name: "Jaculi",
    id: "_jaculi",
    fiveETools: { name: "Jaculi", source: "ToA" },
    type: "Beast",
    size: "Large",
    alignment: "Unaligned",
    armorClass: "14",
    hitPoints: "30 (3d10)",
    speed: {
      walk: "9 m",
      climb: "6 m",
    },
    challengeRating: 0.5,
    abilities: {
      strength: 15,
      dexterity: 14,
      constitution: 11,
      intelligence: 2,
      wisdom: 8,
      charisma: 3,
    },
    skills: {
      athletics: "+4",
      perception: "+1",
      stealth: "+4",
    },
    senses: {
      blindSight: "9 m",
      passivePerception: 11,
    },
    traits: [
      {
        name: "Camouflage",
        description: "The jaculi has advantage on Dexterity (Stealth) checks made to hide.",
      },
      {
        name: "Keen Smell",
        description: "The jaculi has advantage on Wisdom (Perception) checks that rely on smell.",
      },
    ],
    actions: [
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "9 (2d6 + 2) piercing damage.",
      },
      {
        name: "Saut",
        description:
          "Saute 6c en ligne droite, fait une attaque morsure. Si le jaculi saute au moins 2c, l'attaque a l'avantage et inflige 2d6 dégâts supplémentaires.",
      },
    ],
  },
  "statue-archer": {
    name: "Archer statue",
    id: "_statue-archer",
    type: "Artificial",
    size: "Medium",
    armorClass: "17",
    hitPoints: "30 (6d10)",
    immunities: ["perçant", "contondant", "tranchant", "poison", "psi"],
    challengeRating: 1,
    senses: {
      trueSight: "18m",
    },
    actions: [
      {
        name: "Arc",
        type: "Distance",
        modifier: "+5",
        reach: "24/96 m",
        hit: "7 (1d8+1) piercing damage.",
      },
    ],
  },
  "singing-skull": {
    name: "Crâne chantant",
    id: "_singing-skull",
    type: "Undead",
    size: "Tiny",
    challengeRating: 0,
    armorClass: 9,
    hitPoints: "1",
    immunities: ["poison", "psi"],
    traits: [
      {
        name: "Chant abyssal",
        description:
          "Aura de : Résistance aux dégâts contondants, perforants et tranchants d'attaques non magiques. Avantage aux jets de sauvegarde contre les sorts et autres effets magiques. Prend fin si tué ou retirés.",
      },
    ],
    actions: [],
  },
  hadrosaurus: {
    name: "Hadrosaurus",
    id: "_hadrosaurus",
    fiveETools: { name: "Hadrosaurus", source: "VGM" },
    type: "Beast",
    size: "Large",
    alignment: "Unaligned",
    armorClass: "11",
    hitPoints: "19 (3d10 + 3)",
    speed: {
      walk: "12 m",
    },
    challengeRating: 0.25,
    abilities: {
      strength: 15,
      dexterity: 10,
      constitution: 13,
      intelligence: 2,
      wisdom: 10,
      charisma: 5,
    },
    savingThrows: {
      strength: "+2",
      dexterity: "+0",
      constitution: "+1",
      intelligence: "-4",
      wisdom: "+0",
      charisma: "-3",
    },
    skills: {
      perception: "+2",
    },
    senses: {
      passivePerception: 12,
    },
    actions: [
      {
        name: "Tail",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "7 (1d10 + 2) bludgeoning damage.",
      },
    ],
  },
  "grung-elite-warrior": {
    name: "Grung Eli.",
    id: "_grung-elite-warrior",
    fiveETools: { name: "Grung Elite Warrior", source: "VGM" },
    type: "Humanoid (Grung)",
    size: "Small",
    alignment: "Lawful Evil",
    armorClass: 13,
    hitPoints: "49 (9d6 + 18)",
    speed: {
      walk: "7.5 m",
      climb: "7.5 m",
    },
    challengeRating: 2,
    abilities: {
      strength: 7,
      dexterity: 16,
      constitution: 15,
      intelligence: 10,
      wisdom: 11,
      charisma: 12,
    },
    savingThrows: {
      strength: "-2",
      dexterity: "+5",
      constitution: "+2",
      intelligence: "+0",
      wisdom: "+0",
      charisma: "+1",
    },
    skills: {
      athletics: "+2",
      perception: "+2",
      stealth: "+5",
      survival: "+2",
    },
    immunities: ["poison", "poisoned"],
    senses: {
      passivePerception: 12,
    },
    languages: ["Grung"],
    traits: [
      {
        name: "Peau vénéneuse",
        description:
          "Toucher ou aggriper, JdS CON 12 ou empoisonné (selon couleur) pour 1 minute. Relancer JdS à la fin de chaque tour pour finir l'effet.",
      },
      {
        name: "Poison jaune",
        description: "Charmé et parle le Grung",
      },
      {
        name: "Poison orange",
        description: "Effrayé par ses alliés",
      },
      {
        name: "Poison rouge",
        description: "Utiliser son action pour manger la nourriture sur sois",
      },
      {
        name: "Poison vert",
        description:
          "Ne peut se déplacer qu'en grimpant ou en sautant sur place. Une créature volante est forcée à atterir.",
      },
      {
        name: "Poison mauve",
        description: "Se sent l'envie de se couvrir d'eau ou de vase. Ne peut qu'agir en ce sens.",
      },
      {
        name: "Poison bleu",
        description:
          "Doit crier ou fait un bruit fort au début et à la fin de son tour (peut jouer)",
      },
    ],
    actions: [
      {
        name: "Dague",
        type: "Melee or Ranged",
        modifier: "+5",
        reach: "1.5 m ou distance 6/18 m",
        hit: "5 (1d4 + 3) dégâts perçants, JdS CON 12 ou 2d4 poison.",
      },
      {
        name: "Arc court",
        type: "Ranged",
        modifier: "+5",
        reach: "24/96 m",
        hit: "6 (1d6 + 3) dégâts perçant, JdS CON 12 ou 2d4 poison.",
      },
      {
        name: "Cri envoutant (Recharge 6)",
        description: "JdS SAG 12 ou étourdit jusqu'à la fin du prochain tour du Grung",
      },
    ],
  },
  grung: {
    name: "Grung",
    id: "_grung",
    type: "Humanoid (Grung)",
    size: "Small",
    alignment: "Lawful Evil",
    armorClass: 12,
    hitPoints: "11 (2d6 + 4)",
    speed: {
      walk: "7.5 m",
      climb: "7.5 m",
    },
    challengeRating: 0.25,
    abilities: {
      strength: 7,
      dexterity: 14,
      constitution: 15,
      intelligence: 10,
      wisdom: 11,
      charisma: 10,
    },
    savingThrows: {
      strength: "-2",
      dexterity: "+4",
      constitution: "+2",
      intelligence: "+0",
      wisdom: "+0",
      charisma: "+0",
    },
    skills: {
      athletics: "+2",
      perception: "+2",
      stealth: "+4",
      survival: "+2",
    },
    immunities: ["poison", "poisoned"],
    senses: {
      passivePerception: 12,
    },
    languages: ["Grung"],
    traits: [
      {
        name: "Peau vénéneuse",
        description:
          "Toucher ou aggriper, JdS CON 12 ou empoisonné (selon couleur) pour 1 minute. Relancer JdS à la fin de chaque tour pour finir l'effet.",
      },
      {
        name: "Poison jaune",
        description: "Charmé et parle le Grung",
      },
      {
        name: "Poison orange",
        description: "Effrayé par ses alliés",
      },
      {
        name: "Poison rouge",
        description: "Utiliser son action pour manger la nourriture sur sois",
      },
      {
        name: "Poison vert",
        description:
          "Ne peut se déplacer qu'en grimpant ou en sautant sur place. Une créature volante est forcée à atterir.",
      },
      {
        name: "Poison mauve",
        description: "Se sent l'envie de se couvrir d'eau ou de vase. Ne peut qu'agir en ce sens.",
      },
      {
        name: "Poison bleu",
        description:
          "Doit crier ou fait un bruit fort au début et à la fin de son tour (peut jouer)",
      },
    ],
    actions: [
      {
        name: "Dague",
        type: "Melee or Ranged",
        modifier: "+4",
        reach: "1.5 m ou portée 6/18 m",
        hit: "4 (1d4 + 2) dégâts perçants, JdS CON 12 ou 2d4 poison.",
      },
    ],
  },
  zorbo: {
    name: "Zorbo",
    id: "_zorbo",
    fiveETools: { name: "Zorbo", source: "ToA" },
    type: "Monstrosity",
    size: "Small",
    alignment: "Unaligned",
    armorClass: "10 (base) 17 (sanctuaire)",
    hitPoints: "27 (6d6 + 6)",
    speed: {
      walk: "9 m",
      climb: "9 m",
    },
    challengeRating: 0.5,
    abilities: {
      strength: 13,
      dexterity: 11,
      constitution: 13,
      intelligence: 3,
      wisdom: 12,
      charisma: 7,
    },
    savingThrows: {
      strength: "+1",
      dexterity: "+0",
      constitution: "+1",
      intelligence: "-4",
      wisdom: "+1",
      charisma: "-2",
    },
    skills: {
      athletics: "+3",
    },
    senses: {
      passivePerception: 11,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage JdS contre sorts.",
      },
      {
        name: "Armure naturelle",
        description: "CA 15 bois ou os, CA 17 terre ou pierre, CA 19 métal. Sinon 10.",
      },
    ],
    actions: [
      {
        name: "Griffe destructrices",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "8 (2d6 + 1) slashing damage.",
      },
    ],
  },
  "zorbo-acid": {
    name: "Zorbo (Acide)",
    id: "_zorbo-acid",
    type: "Monstrosity",
    size: "Small",
    alignment: "Unaligned",
    armorClass: "10 (base) 17 (sanctuaire)",
    hitPoints: "27 (6d6 + 6)",
    speed: {
      walk: "9 m",
      climb: "9 m",
    },
    challengeRating: 0.5,
    abilities: {
      strength: 13,
      dexterity: 11,
      constitution: 13,
      intelligence: 3,
      wisdom: 12,
      charisma: 7,
    },
    savingThrows: {
      strength: "+1",
      dexterity: "+0",
      constitution: "+1",
      intelligence: "-4",
      wisdom: "+1",
      charisma: "-2",
    },
    skills: {
      athletics: "+3",
    },
    senses: {
      passivePerception: 11,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage JdS contre sorts.",
      },
      {
        name: "Armure naturelle",
        description: "CA 15 bois ou os, CA 17 terre ou pierre, CA 19 métal. Sinon 10.",
      },
    ],
    actions: [
      {
        name: "Griffe destructrices",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "8 (2d6 + 1) slashing damage. JdS DEX 11 ou réduit de 1 la CA d'un objet d'armure portée (armure, bouclier, objet magique). Si l'objet atteint 0, il est détruit.",
      },
    ],
  },
  kuriboh: {
    name: "Kuriboh",
    id: "_kuriboh",
    type: "Bête",
    size: "Small",
    alignment: "Non aligné",
    armorClass: 13,
    hitPoints: "33",
    speed: {
      walk: "15 m",
      fly: "15 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 2,
      dexterity: 16,
      constitution: 10,
      intelligence: 2,
      wisdom: 14,
      charisma: 10,
    },
    skills: {
      stealth: "+5",
      perception: "+4",
    },
    senses: {
      darkvision: "9 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Sens aiguisés",
        description:
          "L’almiraj est avantagé sur les tests de perception basés sur la vue ou l’ouïe.",
      },
    ],
    actions: [
      {
        name: "Corne",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "5 (1d4 + 3) dégâts perforants.",
      },
    ],
  },
  "yuan-ti-broodguard": {
    name: "Garde-couvée yuan-ti",
    id: "_yuan-ti-broodguard",
    fiveETools: { name: "Yuan-ti Broodguard", source: "VGM" },
    type: "Monstrosity",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 14,
    hitPoints: "45 (7d8 + 14)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 2,
    abilities: {
      strength: 15,
      dexterity: 14,
      constitution: 14,
      intelligence: 6,
      wisdom: 11,
      charisma: 4,
    },
    savingThrows: {
      strength: "+4",
      dexterity: "+4",
      wisdom: "+2",
    },
    skills: {
      perception: "+2",
    },
    immunities: ["poison", "charmed", "paralyzed", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 12,
    },
    traits: [
      {
        name: "Téméraire",
        description:
          "Au début de son tour, peut gagner l'avantage à toutes ses attaques de mêlée du tour, mais les attaques contre lui ont l'avantage jusqu'au début de son prochain tour.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure + 2x griffes",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d12 + 2) dégâts perçants.",
      },
      {
        name: "Griffes",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d8 + 2) dégâts tranchants.",
      },
    ],
  },
  "yuan-ti-pureblood": {
    name: "Sang-pur yuan-ti",
    id: "_yuan-ti-pureblood",
    fiveETools: { name: "Yuan-ti Pureblood", source: "MM" },
    type: "Humanoid (Yuan-ti)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 11,
    hitPoints: "40 (9d8)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 11,
      dexterity: 12,
      constitution: 11,
      intelligence: 13,
      wisdom: 12,
      charisma: 14,
    },
    skills: {
      deception: "+6",
      perception: "+3",
      stealth: "+3",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 13,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x attaques de mêlée",
      },
      {
        name: "Cimeterre",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "5 (1d8 + 1) dégâts tranchants.",
      },
      {
        name: "Arc court",
        type: "Ranged",
        modifier: "+3",
        reach: "24/96 m",
        hit: "4 (1d6 + 1) dégâts perçants + 7 (2d6) poison.",
      },
    ],
    spellStats: {
      attackMod: 4,
      spellDC: 12,
    },
    spells: [
      {
        id: "poison-spray",
        summary: "3/jour. 2 cases, JdS CON 12 ou 1d12 poison",
      },
    ],
  },
  "yuan-ti-nightmare-speaker": {
    name: "Diseuse de cauchemars yuan-ti",
    id: "_yuan-ti-nightmare-speaker",
    fiveETools: { name: "Yuan-ti Nightmare Speaker", source: "VGM" },
    type: "Monstrosity (Warlock)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 15,
    hitPoints: "105 (13d8 + 13)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 4,
    abilities: {
      strength: 16,
      dexterity: 14,
      constitution: 13,
      intelligence: 14,
      wisdom: 12,
      charisma: 16,
    },
    savingThrows: {
      wisdom: "+3",
      charisma: "+5",
    },
    skills: {
      deception: "+5",
      stealth: "+4",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "36 m",
      passivePerception: 11,
    },
    traits: [
      {
        name: "Vision diabolique",
        description: "Les ténèbres magiques n'entravent pas sa vision dans le noir.",
      },
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
    ],
    actions: [
      { name: "Ouvrir l'urne", description: "Libère l'élémentaire d'air qui obéit a Fenthaza" },
      {
        name: "Invoquer un cauchemar (Recharge après un repos)",
        description:
          "Cible visible à 12 cases. JdS INT 13 ou 22 (4d10) psychiques + effrayée par une illusion de ses pires peurs (visible d'elle seule, 1 min, concentration). Relancer JdS à la fin de chaque tour : fin sur réussite, 11 (2d10) psychiques sur échec.",
      },
      {
        name: "Attaques multiples",
        description: "1x constriction + 1x cimeterre OU 2x crocs spectraux",
      },
      {
        name: "Crocs spectraux",
        type: "Ranged",
        modifier: "+5",
        reach: "36 m",
        hit: "16 (3d8 + 3) dégâts nécrotiques.",
      },
      {
        name: "Constriction",
        type: "Melee",
        modifier: "+5",
        reach: "3 m",
        hit: "10 (2d6 + 3) dégâts contondants. Cible <= L agrippée (DD 14 pour se libérer) + entravée. 1 cible à la fois.",
      },
      {
        name: "Cimeterre (forme yuan-ti)",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "6 (1d6 + 3) dégâts tranchants.",
      },
    ],
    bonusActions: [
      {
        name: "Changement de forme",
        description:
          "Se transforme en serpent M ou reprend sa vraie forme. Stats identiques, l'équipement n'est pas transformé.",
      },
    ],
    spellStats: {
      attackMod: 5,
      spellDC: 13,
    },
    spells: [
      {
        id: "darkness",
        summary: "2/jour. Sphère de ténèbres de 3 cases de rayon (10 min, concentration)",
      },
      {
        id: "fear",
        summary: "2/jour. Cône de 6 cases, JdS SAG 13 ou effrayé + fuite (1 min, concentration)",
      },
    ],
    behavior:
      "Ouvrir urne > cauchemar sur une cible isolée > Crocs spectraux à distance > Constriction + cimeterre en mêlée",
  },
  "ras-nsi": {
    name: "Ras Nsi",
    id: "_ras-nsi",
    fiveETools: { name: "Ras Nsi", source: "ToA" },
    type: "Monstrosity (Shapechanger, Yuan-ti)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 15,
    hitPoints: "150",
    speed: {
      walk: "9 m",
    },
    challengeRating: 7,
    abilities: {
      strength: 17,
      dexterity: 16,
      constitution: 17,
      intelligence: 18,
      wisdom: 18,
      charisma: 21,
    },
    savingThrows: {
      constitution: "+6",
      wisdom: "+7",
    },
    skills: {
      deception: "+8",
      persuasion: "+8",
      religion: "+7",
      stealth: "+6",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
      {
        name: "Résistance légendaire (2)",
        description: "En cas d'échec de JdS, peut choisir de le réussir à la place.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "3x attaques de mêlée (constriction 1x max)",
      },
      {
        name: "Constriction",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "10 (2d6 + 3) dégâts contondants. Cible agrippée (DD 14 pour se libérer) + entravée. 1 cible à la fois.",
      },
      {
        name: "Épée langue-de-feu",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "8 (1d8 + 3) tranchants, +7 (3d6) feu.",
      },
    ],
    bonusActions: [
      {
        name: "Repli expéditif N1",
        description: "Sprint (concentration) + recast en action bonus tant que concentré",
      },
      { name: "Foulée brumeuse N2", description: "TP de 6 cases (pas d'opportunité)" },
      {
        name: "5 Boucliers volants",
        description:
          "Zone 12 uniquement. Prononcer 'Ssilum' et recevoir +2 CA par bouclier (10 CA). Chaque coup subit détruit un bouclier.",
      },
    ],
    reactions: [
      { name: "Bouclier N1", description: "Augmente le CA de 5 jusqu'au début du prochain tour" },
      { name: "Contresort N3", description: "Interrompre un sort, JdS CON 15" },
    ],
    spellStats: {
      attackMod: 7,
      spellDC: 15,
      slots: {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
      },
    },
    spells: [
      {
        id: "fireball",
        summary: "Rayon 4 cases, JdS DEX 15 ou 8d6 feu (moitié si réussi)",
      },
      {
        id: "counterspell",
        summary: "Réaction. Annule un sort lancé à 12 cases",
      },
      {
        id: "shield",
        summary: "Réaction. +5 CA jusqu'au début de son prochain tour",
      },
      {
        id: "misty-step",
        summary: "Action bonus. Téléportation 6 cases",
      },
      {
        id: "hold-person",
        summary: "JdS SAG 15 ou paralysé. Relancer JdS fin de tour (1 min, concentration)",
      },
      {
        id: "blindness-deafness",
        summary: "JdS CON 15 ou aveuglé ou assourdi (1 min)",
      },
      {
        id: "blight",
        summary: "JdS CON 15 ou 8d8 nécrotiques (moitié si réussi)",
      },
      {
        id: "polymorph",
        summary: "JdS SAG 15 ou transformé en bête (1h, concentration)",
      },
      {
        id: "geas",
        summary:
          "Niv 5. JdS SAG 15 ou charmé : ordre imposé, 5d10 psychiques si désobéit (30 jours)",
      },
      {
        id: "create-undead",
        summary: "Crée jusqu'à 3 goules depuis des cadavres",
      },
      {
        id: "expeditious-retreat",
        summary: "Action bonus. Dash en action bonus (10 min, concentration)",
      },
      {
        id: "false-life",
        summary: "1d4 + 4 PV temporaires (1h)",
      },
    ],
    behavior:
      "T1 Boucliers (bonus) + Création de morts vivants (Action) > Réactions > déplacements en actions bonus > Boule de feu groupée > 3x épée langue-de-feu en mêlée. Fuit en zone 12 si dominé.",
  },
  sekelok: {
    name: "Sekelok",
    id: "_sekelok",
    fiveETools: { name: "Sekelok", source: "ToA" },
    type: "Humanoid (Yuan-ti)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 18,
    hitPoints: "135 (22d8 + 44)",
    speed: {
      walk: "10.5 m",
    },
    challengeRating: 9,
    abilities: {
      strength: 20,
      dexterity: 15,
      constitution: 14,
      intelligence: 10,
      wisdom: 14,
      charisma: 12,
    },
    savingThrows: {
      strength: "+9",
      constitution: "+6",
    },
    skills: {
      athletics: "+9",
      intimidation: "+5",
      perception: "+6",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Common", "Abyssal", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 16,
    },
    traits: [
      {
        name: "Indomptable (2/jour)",
        description: "Relance un JdS raté.",
      },
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "3x épée à deux mains OU 3x arc",
      },
      {
        name: "Épée à deux mains",
        type: "Melee",
        modifier: "+9",
        reach: "1.5 m",
        hit: "12 (2d6 + 5) dégâts tranchants, + 7 (2d6) si Sekelok est au-dessus de 50% PV.",
      },
      {
        name: "Arc",
        type: "Ranged",
        modifier: "+6",
        reach: "24/96 m",
        hit: "5 (1d8 + 2) dégâts perçants, + 7 (2d6) si Sekelok est au-dessus de 50% PV.",
      },
    ],
    bonusActions: [
      {
        name: "Menace de Ras Nsi",
        description:
          "A 50% de Sekelok, il utilise second souffle (+40 PV) et Ras Nsi invoque 4 goules",
      },
    ],
    behavior:
      "Attaque en priorité le porteur du bouclier de Sekelok. 3x Epee, a 50% utilise second souffle + invoque goule",
    spellStats: {
      attackMod: 5,
      spellDC: 13,
    },
    spells: [
      {
        id: "poison-spray",
        summary: "2 cases, JdS CON 13 ou 2d12 poison",
      },
    ],
  },
  "artus-cimber": {
    name: "Artus Cimber",
    id: "_artus-cimber",
    fiveETools: { name: "Artus Cimber", source: "ToA" },
    type: "Humanoid (Human)",
    size: "Medium",
    alignment: "Neutral Good",
    armorClass: 14,
    hitPoints: "82 (15d8 + 15)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 7,
    abilities: {
      strength: 10,
      dexterity: 15,
      constitution: 13,
      intelligence: 17,
      wisdom: 16,
      charisma: 18,
    },
    savingThrows: {
      dexterity: "+5",
      charisma: "+7",
    },
    skills: {
      deception: "+7",
      history: "+9",
      insight: "+6",
      survival: "+9",
    },
    immunities: ["cold (Ring of Winter)"],
    languages: ["Common", "Draconic", "Dwarvish", "Goblin"],
    senses: {
      passivePerception: 13,
    },
    traits: [
      {
        name: "Équipement spécial",
        description: "Anneau de l'hiver (12 charges) + Bookmark (dague +3)",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "3x Signet/arc long OU 1x sort",
      },
      {
        name: "Signet (dague +3)",
        type: "Melee",
        modifier: "+8",
        reach: "1.5 m",
        hit: "7 (1d4 + 5) dégâts perçants.",
      },
      {
        name: "Arc long",
        type: "Ranged",
        modifier: "+5",
        reach: "45/180 m",
        hit: "6 (1d8 + 2) dégâts perçants.",
      },
    ],
    spellStats: {
      attackMod: 9,
      spellDC: 17,
    },
    spells: [
      // {
      //   id: "bigby-s-hand",
      //   summary:
      //     "2 ch. La main est faite de glace, immunisée au froid, inflige des dégâts contondants au lieu de force (poing serré).",
      // },
      // {
      //   id: "cone-of-cold",
      //   summary: "2 ch. Cône de 18 m. JdS CON 17 : 8d8 froid (moitié si réussi).",
      // },
      // {
      //   id: "flesh-to-stone",
      //   summary: "3 ch.  Pétrification, mais de glace",
      // },
      // {
      //   id: "ice-storm",
      //   summary:
      //     "2 ch. Rayon de 6 m. JdS DEX 17 : 2d8 contondant + 4d6 froid (moitié si réussi). La zone devient un terrain difficile.",
      // },
      // {
      //   id: "otiluke-s-freezing-sphere",
      //   summary: "3 ch. Sphère de 12 m de rayon. JdS CON 17 : 10d6 froid (moitié si réussi).",
      // },
      {
        id: "sleet-storm",
        summary:
          "1 ch. Cylindre de 12 m de rayon : terrain difficile, zone fortement obscurcie, flammes exposées éteintes. Entrer ou y commencer tour : JdS DEX 17 ou au sol + déconcentré",
      },
      // {
      //   id: "spike-growth",
      //   summary:
      //     "1 ch. glace - 6m R, terrain difficile, 2d4 givre par case parcourus dans la zone.",
      // },
      {
        id: "wall-of-ice",
        summary:
          "2 ch. Conc. 10 min. 10 panneaux de 3 m ou dôme, 12CA, 30PV. Apparition : JdS DEX 17 ou 10d6 givre (moitié). Traverser la nappe du mur brisé : JdS DEX 17, 5d6 froid (moitié). ",
      },
    ],
  },
  "valindra-shadowmantle": {
    name: "Valindra Shadowmantle",
    id: "_valindra-shadowmantle",
    fiveETools: { name: "Valindra Shadowmantle", source: "ToA" },
    type: "Undead",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 17,
    hitPoints: "135 (18d8 + 54)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 21,
    abilities: {
      strength: 11,
      dexterity: 16,
      constitution: 16,
      intelligence: 20,
      wisdom: 14,
      charisma: 16,
    },
    savingThrows: {
      constitution: "+10",
      intelligence: "+12",
      wisdom: "+9",
    },
    skills: {
      arcana: "+19",
      history: "+12",
      insight: "+9",
      perception: "+9",
    },
    resistances: ["cold", "lightning", "necrotic"],
    immunities: [
      "poison",
      "bludgeoning, piercing, and slashing from nonmagical attacks",
      "charmed",
      "exhaustion",
      "frightened",
      "paralyzed",
      "poisoned",
    ],
    languages: ["Common", "Abyssal", "Draconic", "Dwarvish", "Elvish", "Infernal"],
    senses: {
      trueSight: "36 m",
      passivePerception: 19,
    },
    traits: [
      {
        name: "Masque",
        description:
          "En action bonus, prend l'apparence d'une elfe vivante. Dure jusqu'à ce qu'elle l'annule (action bonus), utilise Regard terrifiant, tombe à 30 PV ou moins, ou subit Dissipation de la magie.",
      },
      {
        name: "Préparation",
        description:
          "Peut échanger un sort préparé contre un autre sort de magicien de même niveau.",
      },
      {
        name: "Résistance légendaire (3/jour)",
        description: "Sur un JdS raté, peut choisir de réussir à la place.",
      },
      {
        name: "Renaissance",
        description:
          "Si détruite, renaît dans un nouveau corps en 1d10 jours (PV au max), à 1 case de son phylactère.",
      },
      {
        name: "Résistance au renvoi",
        description: "Avantage aux JdS contre le renvoi des morts-vivants.",
      },
    ],
    actions: [
      {
        name: "Contact paralysant",
        type: "Melee",
        modifier: "+12",
        reach: "1.5 m",
        hit: "10 (3d6) dégâts de froid. JdS CON 18 ou paralysé 1 min (relance le JdS en fin de tour).",
      },
    ],
    legendaryActions: [
      {
        name: "Sort mineur (1)",
        description: "Valindra lance un sort mineur.",
      },
      {
        name: "Contact paralysant (2)",
        description: "Valindra utilise son Contact paralysant.",
      },
      {
        name: "Regard terrifiant (2)",
        description:
          "Une créature visible dans 2 cases : JdS SAG 18 ou effrayée 1 min (relance en fin de tour). En cas de réussite ou de fin d'effet, immunisée 24 h.",
      },
      {
        name: "Perturbation de la vie (3)",
        description:
          "Chaque créature non morte-vivante dans 4 cases : JdS CON 18, 21 (6d6) dégâts nécrotiques (moitié si réussi).",
      },
    ],
    legendaryActionsSlots: "3",
    spellStats: {
      attackMod: 12,
      spellDC: 20,
      slots: {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 1,
      },
    },
    spells: [
      {
        id: "ray-of-frost",
        summary: "Attaque +12, 1d8 froid, vitesse -2 cases",
      },
      {
        id: "magic-missile",
        summary: "3 projectiles, 1d4 + 1 force chacun, touche automatiquement",
      },
      {
        id: "shield",
        summary: "Réaction. +5 CA jusqu'au prochain tour, bloque Projectile magique",
      },
      {
        id: "thunderwave",
        summary: "Cube 3c, JdS CON 20 ou 2d8 tonnerre + repoussé (moitié)",
      },
      {
        id: "invisibility",
        summary: "Invisible jusqu'à attaque/sort (concentration, 1h)",
      },
      {
        id: "melf-s-acid-arrow",
        summary: "Attaque +12, 4d4 acide + 2d4 au tour suivant",
      },
      {
        id: "mirror-image",
        summary: "3 leurres, détournent les attaques",
      },
      {
        id: "animate-dead",
        summary: "Anime un squelette/zombie sous son contrôle",
      },
      {
        id: "counterspell",
        summary: "Réaction. Annule un sort adverse (niv ≤ 3 auto)",
      },
      {
        id: "dispel-magic",
        summary: "Dissipe les effets magiques (niv ≤ 3 auto)",
      },
      {
        id: "fireball",
        summary: "Sphère 4 cases, JdS DEX 20 ou 8d6 feu (moitié si réussi)",
      },
      {
        id: "blight",
        summary: "JdS CON 20 ou 8d8 nécrotiques (moitié si réussi)",
      },
      {
        id: "dimension-door",
        summary: "Téléportation jusqu'à 100 cases",
      },
      {
        id: "cloudkill",
        summary: "Nuage 4 cases, JdS CON 20 ou 5d8 poison (concentration, se déplace)",
      },
      {
        id: "scrying",
        summary: "Espionne une cible à distance (JdS SAG 20, concentration)",
      },
      {
        id: "disintegrate",
        summary: "JdS DEX 20 ou 10d6 + 40 force ; réduit en poussière si tué",
      },
      {
        id: "globe-of-invulnerability",
        summary: "Bloque les sorts de niv ≤ 5 dans 2 cases (concentration)",
      },
      {
        id: "finger-of-death",
        summary: "JdS CON 20 ou 7d8 + 30 nécrotiques (moitié si réussi) ; tué = zombie",
      },
      {
        id: "plane-shift",
        summary: "Voyage vers un autre plan (JdS CHA 20 pour cible récalcitrante)",
      },
      {
        id: "dominate-monster",
        summary: "JdS SAG 20 ou charmée et contrôlée (concentration, 1h)",
      },
      {
        id: "power-word-stun",
        summary: "Cible ≤ 150 PV étourdie (pas de JdS)",
      },
      {
        id: "power-word-kill",
        summary: "Tue instantanément une cible ≤ 100 PV (pas de JdS)",
      },
    ],
  },
  "yuan-ti-priest": {
    name: "Prêtre yuan-ti",
    id: "_yuan-ti-priest",
    fiveETools: { name: "Yuan-ti Priest", source: "ToA" },
    type: "Monstrosity (Shapechanger, Yuan-ti)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 13,
    hitPoints: "75 (12d8 + 12)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 3,
    abilities: {
      strength: 16,
      dexterity: 14,
      constitution: 13,
      intelligence: 14,
      wisdom: 12,
      charisma: 16,
    },
    skills: {
      deception: "+5",
      stealth: "+4",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 11,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples (forme yuan-ti)",
        description: "2x attaques de mêlée (constriction 1x max).",
      },
      {
        name: "Constriction",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "10 (2d6 + 3) dégâts contondants. Cible agrippée (DD 13 pour se libérer) + entravée. 1 cible à la fois.",
      },
      {
        name: "Cimeterre (forme yuan-ti)",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "6 (1d8 + 3) dégâts tranchants.",
      },
    ],
    spellStats: {
      attackMod: 5,
      spellDC: 13,
    },
    spells: [
      {
        id: "eldritch-blast",
        summary: "2 rais, attaque +5, 1d10 force chacun",
      },
      {
        id: "poison-spray",
        summary: "JdS CON 13 ou 1d12 poison",
      },
    ],
  },
  xopal: {
    name: "Xopal",
    id: "_yxopal",
    fiveETools: { name: "Yuan-ti Pureblood", source: "MM" },
    type: "Humanoid (Yuan-ti)",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 11,
    hitPoints: "60 (9d8)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 11,
      dexterity: 12,
      constitution: 11,
      intelligence: 13,
      wisdom: 12,
      charisma: 14,
    },
    skills: {
      deception: "+6",
      perception: "+3",
      stealth: "+3",
    },
    immunities: ["poison", "poisoned"],
    languages: ["Abyssal", "Common", "Draconic"],
    senses: {
      darkvision: "18 m",
      passivePerception: 13,
    },
    traits: [
      {
        name: "Résistance magique",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
      {
        name: "Poison en bouteilles",
        description:
          "Explosion dans la pièce = sphere de 3 cases de rayon, 1min. Entrer ou débuter son tour dedans = JdS CON 15 ou 4d8 dégâts de poison.",
      },
      {
        name: "Jarre de gaz",
        description:
          "Ouvrir le bouchon : du gaz rempli toute la pièce. JdS CON 13, ou inconscient 1h",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x seringue",
      },
      {
        name: "Seringue de poison",
        type: "Melee",
        modifier: "+3",
        reach: "1.5 m",
        hit: "5 (1d4 + 1) dégâts perforants. JdS CON 15 3d6 poison + condition aveuglé (effet de type poison pendant 1h)",
      },
    ],
    spellStats: {
      attackMod: 4,
      spellDC: 12,
    },
    spells: [
      {
        id: "poison-spray",
        summary: "3/jour. 2 cases, JdS CON 12 ou 1d12 poison",
      },
    ],
  },
  "tyrannosaurus-zombie": {
    name: "Tyrannosaure zombie",
    id: "_tyrannosaurus-zombie",
    fiveETools: { name: "Tyrannosaurus Zombie", source: "ToA" },
    type: "Undead",
    size: "Huge",
    alignment: "Unaligned",
    armorClass: 11,
    hitPoints: "150 (13d12 + 52)",
    speed: {
      walk: "12 m",
    },
    challengeRating: 8,
    abilities: {
      strength: 25,
      dexterity: 6,
      constitution: 19,
      intelligence: 1,
      wisdom: 3,
      charisma: 5,
    },
    immunities: ["poison", "poisoned"],
    senses: {
      darkvision: "18 m",
      passivePerception: 6,
    },
    traits: [
      {
        name: "Vigueur des morts-vivants",
        description:
          "Réduit à 0 PV : JdS CON 5 + dégâts subis ou tombe à 1 PV à la place. Inopérant contre les dégâts radiants ou un coup critique.",
      },
      {
        name: "Explosion de zombie",
        description:
          "Si il reste des zombies en stock (Décharge de zombie), 1d4 zombie apparaissent à la mort.",
      },
      {
        name: "Résistance légendaire (1)",
        description: "En cas d'échec de JdS, peut choisir de le réussir à la place.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure + 1x queue (pas les deux sur la même cible).",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+10",
        reach: "3 m",
        hit: "33 (4d12 + 7) dégâts perçants. Si cible M ou plus petite : agrippée (DD 17 pour se libérer) et entravée. Tant que l'agrippement dure, le tyrannosaure ne peut pas mordre une autre cible ni régurgiter de zombies.",
      },
      {
        name: "Queue",
        type: "Melee",
        modifier: "+10",
        reach: "3 m",
        hit: "20 (3d8 + 7) dégâts contondants.",
      },
    ],
    bonusActions: [
      {
        name: "Décharge de zombie",
        description:
          "Fait apparaître un zombie normal dans un espace libre à 2 cases. Le zombie agit à sa propre initiative. Après chaque régurgitation, lancer 1d6 : sur un 1, il n'a plus de zombies et perd cette compétence.",
      },
    ],
  },
  "skeleton-key": {
    name: "Squeléclé",
    id: "_skeleton-key",
    fiveETools: { name: "Skeleton Key", source: "ToA" },
    type: "Undead",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 13,
    hitPoints: "13 (2d8 + 4)",
    speed: {
      walk: "9 m",
      climb: "9 m",
    },
    challengeRating: 0.25,
    abilities: {
      strength: 10,
      dexterity: 14,
      constitution: 15,
      intelligence: 6,
      wisdom: 8,
      charisma: 5,
    },
    immunities: ["poison", "poisoned", "exhaustion"],
    vulnerabilities: ["bludgeoning"],
    languages: ["understands all languages it spoke in life but can't speak"],
    senses: {
      darkvision: "18 m",
      passivePerception: 9,
    },
    traits: [
      {
        name: "Déplacement sur les murs",
        description:
          "Grimpe les surfaces difficiles, y compris les plafonds tête en bas, sans test de caractéristique.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x dague.",
      },
      {
        name: "Dague",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "4 (1d4 + 2) dégâts perçants.",
      },
    ],
  },
  "tomb-guardian": {
    name: "Gardien de tombe",
    id: "_tomb-guardian",
    fiveETools: { name: "Tomb Guardian", source: "ToA" },
    type: "Construct",
    size: "Medium",
    alignment: "Neutral",
    armorClass: 17,
    hitPoints: "100 (11d8 + 44)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 5,
    abilities: {
      strength: 19,
      dexterity: 9,
      constitution: 18,
      intelligence: 6,
      wisdom: 10,
      charisma: 5,
    },
    immunities: [
      "lightning",
      "poison",
      "bludgeoning",
      "piercing",
      "slashing",
      "charmed",
      "exhaustion",
      "frightened",
      "paralyzed",
      "petrified",
      "poisoned",
    ],
    languages: ["understands the languages of its creator but can't speak"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    traits: [
      {
        name: "Berserk",
        description:
          "A <= 50 PV (50%), chaque tour 1d6 => sur 6 il devient berserk et attaque la cible la plus proche, y compris ses alliés",
      },
      {
        name: "Aversion du feu",
        description:
          "Subir dgts de feu : désavantage aux jets d'attaque et tests de caractéristique jusqu'à la fin de son prochain tour.",
      },
      {
        name: "Forme immuable",
        description: "Immunisé à tout sort ou effet modifiant sa forme.",
      },
      {
        name: "Absorption de la foudre",
        description: "Les dégâts de foudre ne lui font rien : il regagne à la place autant de PV.",
      },
      {
        name: "Résistance à la magie",
        description: "Avantage aux jets de sauvegarde contre les sorts et effets magiques.",
      },
      {
        name: "Armes magiques",
        description: "Ses attaques d'arme sont magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x coup",
      },
      {
        name: "Coup",
        type: "Melee",
        modifier: "+7",
        reach: "1.5 m",
        hit: "13 (2d8 + 4) dégâts force.",
      },
    ],
  },
  otyugh: {
    name: "Otyugh",
    id: "_otyugh",
    type: "Aberration",
    size: "Large",
    alignment: "Neutral",
    armorClass: 14,
    hitPoints: "104 (11d10 + 44)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 5,
    abilities: {
      strength: 16,
      dexterity: 11,
      constitution: 19,
      intelligence: 6,
      wisdom: 13,
      charisma: 6,
    },
    savingThrows: {
      constitution: "+7",
    },
    languages: [
      "Otyugh; telepathy 120 ft. (doesn't allow the receiving creature to respond telepathically)",
    ],
    senses: {
      darkvision: "36 m",
      passivePerception: 11,
    },
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure + 2x tentacule.",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "12 (2d8 + 3) dégâts perçants, et la cible est empoisonnée. À chaque long repos terminé en étant empoisonnée : JdS CON 15, échec = maximum de PV réduit de 5 (1d10) jusqu'à la fin de l'empoisonnement ; réussite = l'empoisonnement prend fin.",
      },
      {
        name: "Tentacule",
        type: "Melee",
        modifier: "+6",
        reach: "3 m",
        hit: "12 (2d8 + 3) dégâts perçants. Cible de taille M ou moins : agrippée (DD 13 pour se libérer) par l'un des deux tentacules.",
      },
      {
        name: "Coup de tentacules",
        description:
          "Chaque créature agrippée par l'otyugh : JdS CON 14, échec = 16 (3d8 + 3) dégâts contondants et étourdie jusqu'au début du prochain tour de l'otyugh ; réussite = moitié des dégâts seulement.",
      },
    ],
  },
  "giant-four-armed-gargoyle": {
    name: "Gargouille géante à quatre bras",
    id: "_giant-four-armed-gargoyle",
    fiveETools: { name: "Giant Four-Armed Gargoyle", source: "ToA" },
    type: "Elemental",
    size: "Large",
    alignment: "Chaotic Evil",
    armorClass: 17,
    hitPoints: "190 (14d10 + 70)",
    speed: {
      walk: "9 m",
      fly: "18 m",
    },
    challengeRating: 10,
    abilities: {
      strength: 19,
      dexterity: 11,
      constitution: 20,
      intelligence: 6,
      wisdom: 11,
      charisma: 9,
    },
    savingThrows: {
      wisdom: "+4",
    },
    skills: {
      perception: "+4",
    },
    resistances: [
      "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine",
    ],
    immunities: ["poison", "exhaustion", "petrified", "poisoned"],
    languages: ["Terran"],
    senses: {
      darkvision: "18 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Fausse apparence",
        description: "Immobile, elle est indiscernable d'une statue inanimée.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure + 4x griffes.",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+8",
        reach: "1.5 m",
        hit: "11 (2d6 + 4) dégâts perçants.",
      },
      {
        name: "Griffes",
        type: "Melee",
        modifier: "+8",
        reach: "1.5 m",
        hit: "9 (2d4 + 4) dégâts tranchants.",
      },
    ],
  },
  "tomb-dwarf": {
    name: "Nain de tombe",
    id: "_tomb-dwarf",
    fiveETools: { name: "Tomb Dwarf", source: "ToA" },
    type: "Undead",
    size: "Medium",
    alignment: "Lawful Evil",
    armorClass: 14,
    hitPoints: "45 (6d8 + 18)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 3,
    abilities: {
      strength: 15,
      dexterity: 14,
      constitution: 16,
      intelligence: 10,
      wisdom: 13,
      charisma: 15,
    },
    skills: {
      perception: "+3",
      stealth: "+4",
    },
    resistances: [
      "necrotic",
      "piercing",
      "slashing",
      "bludgeoning",
      "physical, nonmagical attacks that aren't silvered",
    ],
    immunities: ["poison", "exhaustion", "poisoned"],
    senses: {
      darkvision: "18 m",
      passivePerception: 13,
    },
    actions: [
      {
        name: "Attaques multiples",
        description:
          "2x hache ou 2x arbalète. Peut remplacer une attaque de hache par Absorption de vie.",
      },
      {
        name: "Absorption de vie",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) dégâts nécrotiques. JdS CON 13 ou maximum de PV réduit d'autant jusqu'au prochain long repos (mort si le maximum tombe à 0). Un humanoïde tué se relève en zombie sous son contrôle 24 h plus tard (12 zombies max).",
      },
      {
        name: "Hache d'armes",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d10 + 2) dégâts tranchants",
      },
      {
        name: "Arbalète légère",
        type: "Ranged",
        modifier: "+4",
        reach: "24/96 m",
        hit: "6 (1d8 + 2) dégâts perçants.",
      },
    ],
  },
  nepartak: {
    name: "Nepartak",
    id: "_nepartak",
    fiveETools: { name: "Nepartak", source: "ToA" },
    type: "Undead",
    size: "Tiny",
    alignment: "Neutral Evil",
    armorClass: 13,
    hitPoints: "40 (9d4 + 18)",
    speed: {
      walk: "0 m",
      fly: "12 m (stationnaire)",
    },
    challengeRating: 4,
    abilities: {
      strength: 1,
      dexterity: 17,
      constitution: 14,
      intelligence: 16,
      wisdom: 10,
      charisma: 11,
    },
    skills: {
      arcana: "+5",
      perception: "+2",
    },
    resistances: ["lightning", "necrotic", "piercing"],
    immunities: ["cold", "fire", "poison", "charmed", "frightened", "paralyzed", "prone"],
    languages: ["Common", "telepathy 6 cases"],
    senses: {
      darkvision: "18 m",
      passivePerception: 12,
    },
    traits: [
      {
        name: "Résistance à la magie",
        description: "Avantage aux jets de sauvegarde contre les sorts et effets magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x rayon de feu.",
      },
      {
        name: "Rayon de feu",
        type: "Ranged",
        modifier: "+5",
        reach: "9 m",
        hit: "10 (3d6) dégâts de feu.",
      },
    ],
    reactions: [
      { name: "Bouclier (Sort N1)", description: "+5CA jusqu'au début du prochain tour." },
    ],
    spellStats: {
      attackMod: 5,
      spellDC: 13,
      slots: {
        "1": 3,
        "2": 2,
        "3": 1,
      },
    },
    spells: [
      {
        id: "magic-missile",
        summary: "3 projectiles, 1d4 + 1 force chacun, touche automatiquement",
      },
      {
        id: "blur",
        summary: "Désavantage des attaques adverses (concentration, 1 min)",
      },
      {
        id: "fireball",
        summary: "Sphère de 4 cases de rayon. JdS DEX 13 ou 8d6 feu (moitié si réussi)",
      },
    ],
    behavior:
      "Réaction bouclier > Boule de feu dès que 2+ cibles groupées > Flou si prise pour cible > 2x rayon de feu",
  },
  "swarm-of-undead-spiders": {
    name: "Nuée d'araignées mortes-vivantes",
    id: "_swarm-of-undead-spiders",
    fiveETools: { name: "Swarm of Spiders", source: "MM" },
    type: "Undead",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 12,
    hitPoints: "22 (5d8)",
    speed: {
      walk: "6 m",
      climb: "6 m",
    },
    challengeRating: 0.5,
    abilities: {
      strength: 3,
      dexterity: 13,
      constitution: 10,
      intelligence: 1,
      wisdom: 7,
      charisma: 1,
    },
    resistances: ["bludgeoning", "piercing", "slashing"],
    immunities: [
      "charmed",
      "frightened",
      "grappled",
      "paralyzed",
      "petrified",
      "prone",
      "restrained",
      "stunned",
    ],
    senses: {
      blindSight: "3 m",
      passivePerception: 8,
    },
    traits: [
      {
        name: "Nuée",
        description: "Peu occuper une case ennemie. Pas de régen de PV ou PV temporaire",
      },
    ],
    actions: [
      {
        name: "Morsures",
        type: "Melee",
        modifier: "+3",
        reach: "1,5 m",
        hit: "10 (4d4) dégâts perçants, ou 5 (2d4) si la nuée est à la moitié de ses PV ou moins.",
      },
    ],
  },
  "wongo-mummy": {
    name: "Momie de Wongo (monstre de Su)",
    id: "_wongo-mummy",
    type: "Undead",
    size: "Medium",
    alignment: "Lawful Evil",
    armorClass: 11,
    hitPoints: "58 (9d8 + 18)",
    speed: {
      walk: "6 m",
    },
    challengeRating: 3,
    abilities: {
      strength: 16,
      dexterity: 8,
      constitution: 15,
      intelligence: 6,
      wisdom: 12,
      charisma: 12,
    },
    savingThrows: {
      wisdom: "+3",
    },
    immunities: [
      "necrotic",
      "poison",
      "charmed",
      "exhaustion",
      "frightened",
      "paralyzed",
      "poisoned",
    ],
    vulnerabilities: ["fire"],
    languages: ["Common plus two other languages"],
    senses: {
      darkvision: "18 m",
      passivePerception: 11,
    },
    actions: [
      {
        name: "Attaques multiples",
        description: "2x poing pourrissant + Regard terrifiant.",
      },
      {
        name: "Poing pourrissant",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "8 (1d10 + 3) dégâts contondants + 10 (3d6) dégâts nécrotiques. Maudit : Pas de soin possible (même long repos)",
      },
      {
        name: "Regard terrifiant",
        description:
          "JdS SAG 11 à 9m. Échec = effrayée jusqu'à la fin du prochain tour de la momie. Réussite = immunisée pendant 24 h.",
      },
      {
        name: "Masse d'armes terrifiante (3 charges)",
        description:
          "1er tour de combat : vague de terreur. Créatures au choix à 6 cases ou moins : JdS SAG 15 ou effrayées 1 min (fuite forcée, pas de réaction, action Course uniquement, nouveau jet en fin de chaque tour).",
      },
    ],
    behavior: "Masse d'armes de terreur au 1er tour > 2x poing pourrissant + regard terrifiant",
  },
  "wine-weird": {
    name: "Élémentaire de vin",
    id: "_wine-weird",
    type: "Elemental",
    size: "Large",
    alignment: "Neutral",
    armorClass: 13,
    hitPoints: "65 (10d10 + 10)",
    speed: {
      walk: "1.5 m",
      swim: "18 m",
    },
    challengeRating: 3,
    abilities: {
      strength: 17,
      dexterity: 16,
      constitution: 13,
      intelligence: 11,
      wisdom: 10,
      charisma: 10,
    },
    resistances: ["fire"],
    immunities: [
      "poison",
      "exhaustion",
      "grappled",
      "paralyzed",
      "petrified",
      "poisoned",
      "prone",
      "restrained",
      "unconscious",
    ],
    languages: ["understands Primordial but can't speak"],
    senses: {
      blindSight: "9 m",
      passivePerception: 10,
    },
    traits: [
      {
        name: "Invisible dans le vin",
        description: "Invisible tant qu'il est entièrement immergé dans le vin.",
      },
    ],
    actions: [
      {
        name: "Déferlement",
        type: "Melee",
        modifier: "+5",
        reach: "3 m",
        hit: "13 (3d6 + 3) dégâts de froid. Cible M ou plus petite : agrippée (DD 13 pour se libérer) et entravée jusqu'à la fin de l'agrippement.",
      },
    ],
  },
  "shield-hunter": {
    name: "Chasseur du bouclier",
    id: "_shield-hunter",
    type: "Artificial",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 15,
    hitPoints: "10",
    challengeRating: 0,
    immunities: ["all damage except force"],
    traits: [
      {
        name: "Neutralisation",
        description:
          "Aveuglé si on drape quelque chose d'opaque sur le bouclier ou si on le tourne face au mur. Emporté hors de la salle, il disparaît et réapparaît au mur.",
      },
    ],
    actions: [
      {
        name: "Lance de force (proche)",
        type: "Ranged",
        modifier: "+10",
        reach: "150 m",
        hit: "18 (4d8) dégâts de force sur le personnage visible le plus proche.",
      },
    ],
  },
  "keshma-al-wazir": {
    name: "Keshma al-Wazir",
    id: "_keshma-al-wazir",
    type: "Elemental (Genie)",
    size: "Large",
    alignment: "Neutral",
    armorClass: 18,
    hitPoints: "200 (16d10 + 112)",
    speed: {
      walk: "9 m",
      fly: "9 m (stationnaire)",
    },
    challengeRating: 11,
    abilities: {
      strength: 23,
      dexterity: 12,
      constitution: 24,
      intelligence: 12,
      wisdom: 13,
      charisma: 18,
    },
    savingThrows: {
      dexterity: "+5",
      wisdom: "+5",
    },
    immunities: ["petrified"],
    languages: ["Primordial (Terran)"],
    senses: {
      darkvision: "36 m",
      passivePerception: 11,
    },
    traits: [
      {
        name: "Résistance à la magie",
        description: "Avantage aux JdS contre les sorts et effets magiques.",
      },
      {
        name: "Souhaits",
        description:
          "30 % de chances de connaître Souhait. Ne peut le lancer que pour un non-génie qui formule un vœu ; aucune fatigue pour elle. 3 fois max, puis 365 jours d'attente.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "3x maillet de terre ou 2x explosion de terre.",
      },
      {
        name: "Maillet de terre",
        type: "Melee",
        modifier: "+10",
        reach: "1.5 m",
        hit: "20 (4d6 + 6) dégâts contondants. Cible G ou plus petite : au sol.",
      },
      {
        name: "Explosion de terre",
        type: "Ranged",
        modifier: "+10",
        reach: "36 m",
        hit: "15 (2d8 + 6) dégâts contondants, puis la terre explose : JdS DEX 16 pour chaque créature dans une émanation de 2 cases autour de la cible (cible incluse) ou 10 (3d6) dégâts de tonnerre.",
      },
    ],
    spellStats: {
      attackMod: 8,
      spellDC: 16,
      slots: {
        "1": Infinity,
      },
    },
    spells: [
      {
        id: "detect-evil-and-good",
        summary:
          "À volonté. Détecte aberrations, célestes, élémentaires, fées, fiélons, morts-vivants",
      },
      { id: "detect-magic", summary: "À volonté. Perçoit la magie à 6 cases" },
      { id: "stone-shape", summary: "À volonté. Façonne un bloc de pierre" },
      {
        id: "gaseous-form",
        summary: "(1/jour) Forme gazeuse, vol 2 cases, résistance aux dégâts non magiques",
      },
      {
        id: "invisibility",
        summary: "(1/jour) Invisible jusqu'à attaquer ou lancer un sort (concentration, 1 h)",
      },
      { id: "move-earth", summary: "(1/jour) Remodèle le terrain (concentration, 2 h)" },
      { id: "plane-shift", summary: "(1/jour) Change de plan (échoue dans la tombe : zone 57)" },
      { id: "tongues", summary: "(1/jour) Comprend et parle toutes les langues (1 h)" },
      {
        id: "wall-of-stone",
        summary: "(1/jour) Mur de pierre, 10 panneaux de 2x2 cases (concentration, 10 min)",
      },
    ],
  },
  withers: {
    name: "Flétri",
    id: "_withers",
    fiveETools: { name: "Withers", source: "ToA" },
    type: "Undead",
    size: "Medium",
    alignment: "Neutral Evil",
    armorClass: 14,
    hitPoints: "82 (11d8 + 33)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 4,
    abilities: {
      strength: 15,
      dexterity: 14,
      constitution: 16,
      intelligence: 16,
      wisdom: 13,
      charisma: 15,
    },
    skills: {
      perception: "+3",
      stealth: "+4",
    },
    resistances: ["necrotic"],
    immunities: ["poison", "exhaustion", "poisoned"],
    languages: ["Common", "Old Omuan"],
    senses: {
      darkvision: "18 m",
      passivePerception: 13,
    },
    traits: [
      {
        name: "Sensibilité à la lumière du soleil",
        description:
          "Désavantage aux tests de caractéristique et aux jets d'attaque en plein soleil.",
      },
      {
        name: "Amulette du crâne noir",
        description:
          "6 charges: Se téléporte n'importe ou dans la tombe dans un rayon de 20 cases.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x épée nécrotique. Peut remplacer une attaque par Absorption de vie.",
      },
      {
        name: "Épée nécrotique",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "6 (1d8 + 2) dégâts tranchants + 4 (1d8) dégâts nécrotiques.",
      },
      {
        name: "Absorption de vie",
        description:
          "JdS CON 13 pour une créature à 1 case ou 6 (1d8 + 2) dégâts nécrotiques et maximum de PV réduit d'autant. Un humanoïde tué se relève en zombie sous son contrôle 24 h plus tard (12 zombies max).",
      },
    ],
    bonusActions: [
      {
        name: "Repli expéditif (sort niv. 1)",
        description:
          "Action Foncer immédiate, puis en action bonus à chaque tour (concentration, 10 min).",
      },
    ],
    spellStats: {
      attackMod: 5,
      spellDC: 13,
      slots: {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 1,
      },
    },
    spells: [
      { id: "acid-splash", summary: "JdS DEX ou 2d6 acide, jusqu'à 2 créatures adjacentes" },
      { id: "detect-magic", summary: "Perçoit la magie à 6 cases (concentration, 10 min)" },
      {
        id: "thunderwave",
        summary: "Cube de 3 cases : JdS CON ou 2d8 tonnerre et repoussé de 2 cases",
      },
      {
        id: "darkness",
        summary: "Sphère de ténèbres magiques de 3 cases de rayon (concentration, 10 min)",
      },
      { id: "hold-person", summary: "JdS SAG ou humanoïde paralysé (concentration, 1 min)" },
      { id: "rope-trick", summary: "Espace extradimensionnel refuge pour 8 créatures (1 h)" },
      { id: "dispel-magic", summary: "Met fin aux sorts de niveau 3 ou moins sur une cible" },
      {
        id: "lightning-bolt",
        summary: "Ligne de 20 cases : JdS DEX ou 8d6 foudre (moitié si réussi)",
      },
      {
        id: "blight",
        summary: "JdS CON ou 8d8 nécrotiques (moitié si réussi), désavantage pour les plantes",
      },
      {
        id: "wall-of-fire",
        summary:
          "Mur de feu : JdS DEX ou 5d8 feu ; garde pour couvrir sa fuite (concentration, 1 min)",
      },
      {
        id: "telekinesis",
        summary: "Déplace créature (JdS FOR) ou objet de 500 kg à 6 cases (concentration, 10 min)",
      },
    ],
  },
  "glass-cauldron": {
    name: "Chaudron de verre",
    id: "_glass-cauldron",
    armorClass: 15,
    hitPoints: "22",
    type: "Décor",
    size: "M",
    alignment: "N/A",
    vulnerabilities: ["Contondant", "Tonnerre"],
    immunities: ["Poison", "Psychique"],
    speed: {
      walk: "0 m",
    },
    abilities: {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    senses: {
      passivePerception: 0,
    },
    challengeRating: 0,
    actions: [],
  },
  "spiked-tomb-guardian": {
    name: "Gardien de tombe à pointes",
    id: "_spiked-tomb-guardian",
    fiveETools: { name: "Tomb Guardian", source: "ToA" },
    type: "Construct",
    size: "Medium",
    alignment: "Neutral",
    armorClass: 17,
    hitPoints: "100 (11d8 + 44)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 5,
    abilities: {
      strength: 19,
      dexterity: 9,
      constitution: 18,
      intelligence: 6,
      wisdom: 10,
      charisma: 5,
    },
    immunities: [
      "lightning",
      "poison",
      "bludgeoning",
      "piercing",
      "slashing",
      "charmed",
      "exhaustion",
      "frightened",
      "paralyzed",
      "petrified",
      "poisoned",
    ],
    languages: ["understands the languages of its creator but can't speak"],
    senses: {
      darkvision: "18 m",
      passivePerception: 10,
    },
    traits: [
      {
        name: "Enchaînés",
        description:
          "Ne peut pas s'éloigner de l'autre à plus de 3c, dégâts répartis entre les deux. Si cassé (voir ennemi), devient instantanément berserk.",
      },
      {
        name: "Berserk",
        description:
          "A <= 50 PV (50%), chaque tour 1d6 => sur 6 il devient berserk et attaque la cible la plus proche, y compris ses alliés",
      },
      {
        name: "Aversion du feu",
        description:
          "Subir dgts de feu : désavantage aux jets d'attaque et tests de caractéristique jusqu'à la fin de son prochain tour.",
      },
      {
        name: "Forme immuable",
        description: "Immunisé à tout sort ou effet modifiant sa forme.",
      },
      {
        name: "Absorption de la foudre",
        description: "Les dégâts de foudre ne lui font rien : il regagne à la place autant de PV.",
      },
      {
        name: "Résistance à la magie",
        description: "Avantage aux jets de sauvegarde contre les sorts et effets magiques.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x gantelet à pointes",
      },
      {
        name: "Coup",
        type: "Melee",
        modifier: "+7",
        reach: "1.5 m",
        hit: "13 (2d8 + 4) dégâts contondants + 7 (2d6) dégâts perçants.",
      },
    ],
  },
  "lord-of-the-feast": {
    name: "Seigneur du festin",
    id: "_lord-of-the-feast",
    type: "Décor",
    size: "Medium",
    alignment: "N/A",
    armorClass: 5,
    hitPoints: "22",
    speed: {
      walk: "0 m",
    },
    challengeRating: 0,
    abilities: {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    immunities: ["poison", "psychic"],
    senses: {
      passivePerception: 0,
    },
    traits: [
      {
        name: "Tête de sanglier géant",
        description:
          "Tête pourrissante fixée au mur derrière le 3e rideau. Objet M. Le détruire met fin au charme sur toutes les créatures.",
      },
      {
        name: "Charme du festin",
        description:
          "Tout humanoïde qui voit la tête : JdS SAG 16 ou charmé. À son tour, le charmé ne fait que s'approcher et mettre sa tête dans la gueule (une seule à la fois, les autres attendent). Relance le JdS à chaque fois qu'il subit des dégâts. Réussite : immunisé 24 h.",
      },
      {
        name: "Mâchoires",
        description:
          "Créature qui finit son tour la tête dans la gueule : 22 (4d10) dégâts tranchants. Décapitée si réduite à 0 PV.",
      },
    ],
    actions: [],
  },
  "rotating-room": {
    name: "Salle tournante",
    id: "_rotating-room",
    type: "Décor",
    size: "TG",
    alignment: "N/A",
    armorClass: 0,
    hitPoints: "1",
    challengeRating: 0,
    actions: [
      {
        name: "Effet de la salle",
        description: "lancer 1d20 pour déterminer l'effet déclenché par les visages de démons.",
      },
    ],
    traits: [
      {
        name: "1-6. Gaz soporifique",
        description:
          "Les visages de démons exhalent des jets de gaz soporifique qui se dissipe rapidement. JdS CON 15 ou tomber inconsciente. Une créature inconsciente peut refaire le JdS chaque fois qu'elle subit des dégâts, mettant fin à l'effet en cas de réussite.",
      },
      {
        name: "7-12. Poussière scintillante",
        description:
          "Les visages de démons exhalent des jets de poussière scintillante. Chaque créature dans la salle qui rate un JdS SAG 15 est aveuglée. La cécité dure jusqu'à ce qu'elle soit soignée par Restauration partielle ou une magie similaire.",
      },
      {
        name: "13-18. Pointes de pierre",
        description:
          "Des pointes de pierre de 15 cm jaillissent magiquement des murs. Toute créature qui subit des dégâts de la salle au début de son tour subit 11 (2d10) dégâts perforants supplémentaires.",
      },
      {
        name: "19-20. Gaz incendiaire",
        description:
          "Les visages de démons crachent des jets de gaz incendiaire qui s'enflamme aussitôt, remplissant la salle de flammes. Chaque créature dans la salle subit 45 (10d8) dégâts de feu.",
      },
    ],
  },
  "escape-door": {
    name: "Porte de sortie",
    id: "_escape-door",
    type: "Décor",
    size: "G",
    alignment: "N/A",
    armorClass: 17,
    hitPoints: "50",
    challengeRating: 0,
    immunities: ["Feu", "Perforant", "Poison", "Psychique", "Tranchant", "Tonnerre"],
    traits: [
      {
        name: "Forcer la porte",
        description: "Peut être arrachée avec un test de FOR (Athlétisme) DD 26, ou détruite.",
      },
    ],
    actions: [],
  },
  "guardian-chain": {
    name: "Chaîne",
    id: "_guardian-chain",
    type: "Décor",
    size: "M",
    alignment: "N/A",
    armorClass: 18,
    hitPoints: "5",
    challengeRating: 0,
    immunities: ["Poison", "Psychique"],
    traits: [
      {
        name: "Seuil de dégâts",
        description:
          "Immunisée contre toute instance de moins de 10 dégâts ; une instance de 10 dégâts ou plus inflige ses dégâts normalement.",
      },
      {
        name: "Rupture",
        description: "Si la chaîne casse, les deux gardiens deviennent immédiatement berserk.",
      },
    ],
    actions: [],
  },
  "magnetic-sphere": {
    name: "Sphère magnétique",
    id: "_magnetic-sphere",
    type: "Objet",
    size: "G",
    alignment: "N/A",
    armorClass: 20,
    hitPoints: "100",
    challengeRating: 0,
    resistances: ["Contondant", "Perçant", "tranchant"],
    immunities: ["Poison", "Psychique"],
    traits: [
      {
        name: "Champ magnétique",
        description:
          "Tant que le champ est actif, toute attaque contre la sphère avec une arme en métal touche automatiquement, mais l'arme reste collée à la sphère après l'impact.",
      },
    ],
    actions: [],
  },
  belchorzh: {
    name: "Belchorzh l'Invisible",
    id: "_belchorzh",
    type: "Aberration",
    size: "Large",
    alignment: "Lawful Evil",
    armorClass: 18,
    hitPoints: "240 (20d10 + 80)",
    speed: {
      walk: "1.5 m",
      fly: "12 m (stationnaire)",
    },
    challengeRating: 13,
    abilities: {
      strength: 16,
      dexterity: 14,
      constitution: 18,
      intelligence: 17,
      wisdom: 15,
      charisma: 17,
    },
    savingThrows: {
      constitution: "+9",
      wisdom: "+7",
    },
    skills: {
      perception: "+12",
    },
    immunities: ["prone"],
    languages: ["Deep Speech", "Undercommon"],
    senses: {
      darkvision: "36 m",
      passivePerception: 22,
    },
    traits: [
      {
        name: "Résistance légendaire (3/jour)",
        description: "Réussir un JdS après avoir raté",
      },
      {
        name: "Invisibilité",
        description:
          "Désavantage aux attaques subies. Nécessite d'être localisé. Avantage initiative et jets d'attaque.",
      },
    ],
    actions: [
      {
        name: "2x Morsure",
        type: "Melee",
        modifier: "+8",
        reach: "1.5 m",
        hit: "13 (3d6 + 3) dégâts perçants.",
      },
      {
        name: "4x Rayons oculaires",
        description: "Cible visible à 24 cases, 1d10 (relancer si déjà utilisé ce tour)",
      },
      {
        name: "1. Charme",
        description: "JdS SAG 16 (moitié) 3d8 psychiques + charmé 1 h ou jusqu'à subir des dégâts",
      },
      {
        name: "2. Paralysie",
        description: "JdS CON 16 paralysé pendant 10 tours, relancer JdS en fin de tour",
      },
      {
        name: "3. Peur",
        description:
          "JdS SAG 16 (moitié) 4d6 psychiques + effrayé jusqu'à la fin de son prochain tour",
      },
      {
        name: "4. Lenteur",
        description:
          "JdS CON 16 (moitié) 4d8 nécrotiques ; jusqu'à la fin de son prochain tour vitesse /2, pas de réaction, action OU action bonus.",
      },
      {
        name: "5. Affaiblissement",
        description:
          "JdS CON 16 (moitié) 3d8 poison + empoisonné jusqu'à la fin de son prochain tour (ne peut regagner de PV)",
      },
      {
        name: "6. Télékinésie",
        description:
          "JdS FOR 16, déplacé jusqu'à 6 cases + entravé jusqu'au début du prochain tour du tyrannoeil",
      },
      {
        name: "7. Sommeil",
        description:
          "JdS SAG 16, inconscient 10 tours, finit si dégâts ou réveillé (action via un allié adjacent).",
      },
      {
        name: "8. Pétrification",
        description:
          "JdS CON 16 échec = entravé, relance fin de son prochain tour ; 2e échec = pétrifié.",
      },
      {
        name: "9. Désintégration",
        description: "JdS DEX 16 (moitié) 8d8 force. Désintégré si 0 PV",
      },
      {
        name: "10. Mort",
        description: "JdS DEX 16 (moitié) 10d10 nécrotiques. Meurt si 0 PV",
      },
    ],
    bonusActions: [
      {
        name: "Cône antimagie",
        description:
          "L'œil central émet un cône de 6 cases qui agit comme Champ antimagie jusqu'au début de son prochain tour (bloque aussi ses propres rayons). Champ antimagie : aucun lancement de sort, suppression des buffs magiques et effet magiques des objets. Aucune nouvelle application d'effet magique dans le champ",
      },
    ],
    legendaryActions: [
      {
        name: "Croquer",
        description: "2x morsure",
      },
      {
        name: "Regard",
        description: "1x rayons oculaires",
      },
    ],
    legendaryActionsSlots: "3",
  },
  "hatchling-silver-dragon": {
    name: "Dragonnet d'argent",
    id: "_hatchling-silver-dragon",
    type: "Dragon",
    size: "Medium",
    alignment: "Lawful Good",
    armorClass: 16,
    hitPoints: "39 (6d8 + 12)",
    speed: { walk: "9 m", fly: "12 m" },
    challengeRating: 2,
    abilities: {
      strength: 17,
      dexterity: 10,
      constitution: 15,
      intelligence: 12,
      wisdom: 11,
      charisma: 15,
    },
    savingThrows: { dexterity: "+2", wisdom: "+2" },
    skills: { perception: "+4", stealth: "+2" },
    immunities: ["cold"],
    languages: ["Common", "Draconic"],
    senses: {
      blindSight: "3 m",
      darkvision: "18 m",
      passivePerception: 14,
    },
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure + 1x bond",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "8 (1d10 + 3) dégâts perçants.",
      },
      {
        name: "Bond",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "7 (1d8 + 3) dégâts tranchants. Cible de taille M ou moins : au sol.",
      },
      {
        name: "Souffle glacial (1/jour)",
        description: "Cône de 3 cases. JdS CON 12 : 18 (4d8) froid (moitié si réussi).",
      },
      {
        name: "Souffle paralysant (1/jour)",
        description:
          "Cône de 3 cases. JdS CON 12. 1er échec : incapacité jusqu'à la fin de son prochain tour, puis relance. 2e échec : paralysé, relance en fin de chaque tour (fin si réussi). Réussite auto après 1 min.",
      },
    ],
  },
  "terracotta-warrior": {
    name: "Guerrier de terre cuite",
    id: "_terracotta-warrior",
    fiveETools: { name: "Terracotta Warrior", source: "ToA" },
    type: "Construct",
    size: "Medium",
    alignment: "Unaligned",
    armorClass: 18,
    hitPoints: "33 (6d8 + 6)",
    speed: {
      walk: "7.5 m",
    },
    challengeRating: 1,
    abilities: {
      strength: 14,
      dexterity: 11,
      constitution: 13,
      intelligence: 1,
      wisdom: 3,
      charisma: 1,
    },
    immunities: [
      "poison",
      "psychic",
      "blinded",
      "charmed",
      "deafened",
      "exhaustion",
      "frightened",
      "paralyzed",
      "petrified",
      "poisoned",
    ],
    senses: {
      blindSight: "18 m (aveugle au-delà)",
      passivePerception: 6,
    },
    traits: [
      {
        name: "Fragile",
        description: "Un coup critique contre le guerrier le brise : il est détruit.",
      },
      {
        name: "Sensibilité à l'antimagie",
        description:
          "Incapacité dans un champ antimagie. Ciblé par dissipation de la magie : JdS CON contre le DD du lanceur ou inconscient 1 min.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "2x épée courte.",
      },
      {
        name: "Épée courte",
        type: "Melee",
        modifier: "+4",
        reach: "1.5 m",
        hit: "5 (1d6 + 2) dégâts perçants.",
      },
    ],
  },
  bodak: {
    name: "Bodak",
    id: "_bodak",
    fiveETools: { name: "Bodak", source: "VGM" },
    type: "Undead",
    size: "Medium",
    alignment: "Chaotic Evil",
    armorClass: 15,
    hitPoints: "58 (9d8 + 18)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 6,
    abilities: {
      strength: 15,
      dexterity: 16,
      constitution: 15,
      intelligence: 7,
      wisdom: 12,
      charisma: 12,
    },
    skills: {
      perception: "+4",
      stealth: "+6",
    },
    resistances: ["cold", "fire", "necrotic", "bludgeoning", "piercing", "slashing"],
    immunities: ["lightning", "poison", "charmed", "frightened", "poisoned"],
    languages: ["Abyssal", "the languages it knew in life"],
    senses: {
      darkvision: "36 m",
      passivePerception: 14,
    },
    traits: [
      {
        name: "Regard mortel",
        description:
          "Portée de 6 cases, voir le Bodak : JdS CON 13 ou 3d10 psychique, échec 5+ : 0 PV. Détourner le regard pour éviter, mais subir désavantages attaques.",
      },
      {
        name: "Aura d'annihilation",
        description: "Aura 6 cases. finir son tour dedans : subir 1d8 dégâts nécrotiques.",
      },
    ],
    actions: [
      {
        name: "Poing",
        type: "Melee",
        modifier: "+5",
        reach: "1.5 m",
        hit: "4 (1d4 + 2) dégâts contondants + 9 (2d8) nécrotiques.",
      },
      {
        name: "Regard flétrissant",
        description:
          "Une créature visible à 12 cases : JdS CON 13  ou 22 (4d10) nécrotiques (moitié).",
      },
    ],
  },
  yraggath: {
    name: "Yraggath (Troll)",
    id: "_yraggath",
    type: "Giant",
    size: "Large",
    alignment: "Chaotic Evil",
    armorClass: 15,
    hitPoints: "94 (9d10 + 45)",
    speed: {
      walk: "9 m",
    },
    challengeRating: 5,
    abilities: {
      strength: 18,
      dexterity: 13,
      constitution: 20,
      intelligence: 7,
      wisdom: 9,
      charisma: 7,
    },
    skills: {
      perception: "+5",
    },
    languages: ["Giant"],
    senses: {
      darkvision: "18 m",
      passivePerception: 15,
    },
    traits: [
      {
        name: "Membres répugnants (4/jour)",
        description:
          "Si <50% PV ET subit 15+ tranchant en 1 tour : ajoute un membre de troll au combat et subit 1 épuisement (-2 jets).",
      },
      {
        name: "Régénération",
        description:
          "+15 PV début du tour. Feu ou acide : inopérant. Ne meurt que s'il commence son tour à 0 PV sans régénérer.",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "3x lacération.",
      },
      {
        name: "Lacération",
        type: "Melee",
        modifier: "+7",
        reach: "3 m",
        hit: "11 (2d6 + 4) dégâts tranchants.",
      },
    ],
  },
  zaal: {
    name: "Zaal (Minotaur)",
    id: "_zaal",
    type: "Monstrosity",
    size: "Large",
    alignment: "Chaotic Evil",
    armorClass: 14,
    hitPoints: "85 (10d10 + 30)",
    speed: {
      walk: "12 m",
    },
    challengeRating: 3,
    abilities: {
      strength: 18,
      dexterity: 11,
      constitution: 16,
      intelligence: 6,
      wisdom: 16,
      charisma: 9,
    },
    skills: {
      perception: "+7",
      survival: "+7",
    },
    languages: ["Abyssal"],
    senses: {
      darkvision: "18 m",
      passivePerception: 17,
    },
    actions: [
      {
        name: "Hache géante",
        type: "Melee",
        modifier: "+6",
        reach: "3 m",
        hit: "10 (1d12 + 4) dégâts tranchants + 10 (3d6) nécrotiques.",
      },
      {
        name: "Encorner (Recharge 5–6)",
        type: "Melee",
        modifier: "+6",
        reach: "1.5 m",
        hit: "18 (4d6 + 4) dégâts perçants. Charge 2 cases : +10 (3d6) perçants + au sol.",
      },
    ],
  },
  "zombie-hydra": {
    name: "Hydre zombie",
    id: "_zombie-hydra",
    type: "Undead",
    size: "Huge",
    alignment: "Unaligned",
    armorClass: 15,
    hitPoints: "230 (16d12 + 80)",
    speed: {
      walk: "12 m",
      swim: "12 m",
    },
    challengeRating: 8,
    abilities: {
      strength: 20,
      dexterity: 12,
      constitution: 20,
      intelligence: 2,
      wisdom: 10,
      charisma: 7,
    },
    skills: {
      perception: "+6",
    },
    immunities: ["blinded", "charmed", "deafened", "frightened", "stunned", "unconscious"],
    senses: {
      darkvision: "18 m",
      passivePerception: 16,
    },
    traits: [
      {
        name: "TL;DR",
        description:
          "Perd une tête si 35 dgts en 1 tour. Si pas subit radiant : repousse 2x nombre de tête coupée. +25PV par tour",
      },
      {
        name: "Têtes multiples",
        description:
          "5 têtes. 35+ dégâts en un tour : une tête meurt. Meurt si toutes ses têtes sont mortes. Fin de son tour (≥1 tête vivante) : 2 têtes repoussent par tête morte depuis son dernier tour, +30 PV. Seuls les dégâts radiants subis depuis son dernier tour empêchent la repousse.",
      },
      {
        name: "Têtes réactives",
        description: "1 attaques d'opportunité supplémentaire par tête",
      },
      {
        name: "Robustesse de mort-vivant",
        description:
          "JdS CON DD 5 + dégâts subis, sauf dégâts radiants ou coup critique pour mourir",
      },
    ],
    actions: [
      {
        name: "Attaques multiples",
        description: "1x morsure par tête (5)",
      },
      {
        name: "Morsure",
        type: "Melee",
        modifier: "+8",
        reach: "3 m",
        hit: "10 (1d10 + 5) dégâts perçants.",
      },
    ],
  },
};
