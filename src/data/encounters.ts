import { Encounter } from "@/types/types";

export const encounters: Encounter[] = [
  {
    name: "Quartier des entrepôts - Ankylo",
    id: 61,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Port Nyanzaru",
      mapMarker: "P1",
    },
    ennemies: {
      "1": [
        {
          id: "ankylosaurus",
          color: "orange",
        },
      ],
    },
    informations: [
      "Ajouter Rokah au combat.",
      "Rokah endort la créature avec sa sarbacane quand ça tourne au vinaigre",
    ],
    youtubeId: "fqW--C1hxl8",
  },
  {
    name: "Cave - Gorge de Malar",
    id: 62,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Port Nyanzaru",
      mapMarker: "P2",
    },
    ennemies: {
      "1": [
        {
          id: "zombie",
          color: "#aad09a",
        },
        {
          id: "zombie",
          color: "#57abbb",
        },
        {
          id: "zombie",
          color: "#d3bf69",
        },
      ],
    },
    youtubeId: "2GX9lVHfnxs",
  },
  {
    name: "Taverne - Bandits",
    id: 63,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Port Nyanzaru",
      mapMarker: "P3",
    },
    ennemies: {
      "1": [
        {
          id: "bandit",
          color: "#f10000",
        },
        {
          id: "bandit",
          color: "#1c8811",
        },
        {
          id: "bandit",
          color: "#1383c5",
        },
        {
          id: "bandit",
          color: "#fd7400",
        },
      ],
    },
    youtubeId: "NYtPB459e6Y",
  },
  {
    name: "Plage - pirates",
    id: 65,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fort Beluarian",
      mapMarker: "FB1",
    },
    ennemies: {
      "1": [
        {
          id: "bandit",
          variant: "cimeterre",
          color: "#CA9F63",
        },
        {
          id: "bandit",
          variant: "cimeterre",
          color: "#6F8451",
        },
        {
          id: "bandit",
          variant: "cimeterre",
          color: "#49535F",
        },
        {
          id: "bandit",
          variant: "pistolet",
          color: "#CA9F63",
        },
        {
          id: "bandit",
          variant: "pistolet",
          color: "#6F8451",
        },
        {
          id: "bandit",
          variant: "pistolet",
          color: "#49535F",
        },
      ],
    },
    informations: ["Lorsque plus que 2 en vie, prennent la fuite vers le bateau."],
    loots: [
      "Carte (physique a donner)",
      "7po 15pa",
      "plume de ptéranodon (décorative)",
      "une caisse de poudre noire de 30kg",
    ],
    youtubeId: "2GX9lVHfnxs",
  },
  {
    name: "Goules & zombies",
    id: 66,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fort Beluarian",
      mapMarker: "FB2",
    },
    ennemies: {
      "1": [
        {
          id: "zombie",
          color: "#aad09a",
        },
        {
          id: "zombie",
          color: "#57abbb",
        },
        {
          id: "zombie",
          color: "#d3bf69",
        },
        {
          id: "ghoul",
          variant: "homme",
          color: "#1fa483",
        },
        {
          id: "ghoul",
          variant: "femme",
          color: "#8dd549",
        },
        {
          id: "ghoul",
          variant: "homme",
          color: "#A0A667",
        },
      ],
    },
    informations: ["Voir comportement sur Notion."],
    loots: [
      "20 po par tête de goule",
      "10 po par tête de zombie",
      "1 amulette mécanique",
      "1 joueur roll 1d100 dans la table de loots",
    ],
    youtubeId: "w54512C_A2k",
  },
  {
    name: "Guenaudes marines",
    id: 64,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC1",
    },
    ennemies: {
      "1": [
        {
          id: "sea-hag",
          color: "#817D98",
        },
        {
          id: "sea-hag",
          color: "#788892",
        },
        {
          id: "sea-hag",
          color: "#96766D",
        },
      ],
    },
    informations: [
      "Déguisement DD13. Baihu OK",
      "Utilise vile apparence dès que qqun est à portée",
    ],
    loots: [
      "Fiole de Venin de serpent (JdS CON 11 (moitié) ou 3d6 dmg)",
      "Un étrange masque en bois peint, serti de 9 gemmes (10po chacune)",
      "Une carte indiquant Mbala (pointer sur la carte des joueurs.",
      "Elle est annotée avec les textes suivants :",
      "La vieille ne dort jamais",
      "Ce qui pourrit en haut nourrit ce qui rampe en bas",
    ],
    youtubeId: "8Q7cioftmKs",
  },
  {
    name: "Goules & zombies",
    id: 67,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC2",
    },
    ennemies: {
      "1": [
        {
          id: "zombie",
          color: "#aad09a",
        },
        {
          id: "zombie",
          color: "#57abbb",
        },
        {
          id: "ghoul",
          variant: "homme",
          color: "#1fa483",
        },
        {
          id: "ghoul",
          variant: "homme",
          color: "#A0A667",
        },
      ],
    },
    youtubeId: "5iMeaTItPhE",
  },
  {
    name: "Ptérosaurien dans la glace",
    id: 68,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC3",
    },
    ennemies: {
      "1": ["_pterafolk", "_pterafolk", "_pterafolk"],
    },
    informations: [
      "Artus Cimber pop au 2eme ou 3eme tour et lance glacification sur un ptérosaurien qui se fracasse en 1000 morceaux au sol.",
    ],
    youtubeId: "5iMeaTItPhE",
  },
  {
    name: "Totem de guerre Batiri",
    id: 69,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC4",
    },
    ennemies: {
      "1": [
        {
          id: "_batiri-battle-stack",
          color: "#aad09a",
        },
        {
          id: "_batiri-battle-stack",
          color: "#d08403",
        },
      ],
    },
    youtubeId: "06QeWIOvHHI",
  },
  {
    name: "Troupe de chasse Batari",
    id: 70,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Camp Vertu",
      mapMarker: "CV1",
    },
    ennemies: {
      "1": [
        {
          id: "_deinonychus",
          color: "#30850e",
        },
        {
          id: "_deinonychus",
          color: "#d52c06",
        },
        {
          id: "goblin-warrior",
          color: "#a88204",
        },
        {
          id: "goblin-warrior",
          color: "#025e13",
        },
        {
          id: "axe-beak",
          color: "#09255e",
        },
        {
          id: "axe-beak",
          color: "#efb500",
        },
      ],
    },
    youtubeId: "jFGq3nwApvA",
  },
  {
    name: "Lianes assassines",
    id: 71,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC5",
    },
    ennemies: {
      "1": [
        {
          id: "_assassin-vine",
          color: "#699846",
        },
        {
          id: "_assassin-vine",
          color: "#5E4737",
        },
        {
          id: "swarm-of-bats",
          color: "#C64C38",
        },
        {
          id: "swarm-of-bats",
          color: "#7D9D85",
        },
        {
          id: "swarm-of-bats",
          color: "#3D444A",
        },
        {
          id: "swarm-of-insects",
          color: "#4D8E31",
        },
        {
          id: "swarm-of-insects",
          color: "#6B5032",
        },
        {
          id: "swarm-of-insects",
          color: "#40204A",
        },
      ],
    },
    youtubeId: "morqY2DkGuk",
  },
  {
    name: "Village de Yellyark",
    id: 72,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Yellyark",
      mapMarker: "Y1",
    },
    ennemies: {
      "1": [
        {
          id: "swarm-of-insects",
          color: "#4D8E31",
        },
        {
          id: "swarm-of-insects",
          variant: "1",
          color: "#6B5032",
        },
        {
          id: "swarm-of-insects",
          color: "#40204A",
        },
        {
          id: "swarm-of-insects",
          color: "#8D9190",
        },
        {
          id: "swarm-of-insects",
          color: "#496B5D",
        },
        {
          id: "swarm-of-insects",
          variant: "2",
          color: "#6B5032",
        },
        {
          id: "goblin-warrior",
          variant: "Epee",
          color: "#ff0000",
        },
        {
          id: "goblin-warrior",
          variant: "Epee",
          color: "#463636",
        },
        {
          id: "goblin-warrior",
          variant: "Epee",
          color: "#7a00ff",
        },
        {
          id: "goblin-warrior",
          variant: "Epee",
          color: "#296c0b",
        },
        {
          id: "goblin-warrior",
          variant: "Arc",
          color: "#ff0000",
        },
        {
          id: "goblin-warrior",
          variant: "Arc",
          color: "#463636",
        },
        {
          id: "goblin-warrior",
          variant: "Arc",
          color: "#7a00ff",
        },
        {
          id: "goblin-warrior",
          variant: "Arc",
          color: "#296c0b",
        },
        { id: "goblin-boss", color: "#6B5032" },
      ],
    },
    youtubeId: "jFGq3nwApvA",
  },
  {
    name: "Attrape-homme",
    id: 73,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Nangaloré",
      mapMarker: "NG1",
    },
    ennemies: {
      "1": [
        {
          id: "_mantrap",
          color: "#BB564E",
        },
        {
          id: "_yellow-musk-creeper",
          color: "#F4ED37",
        },
        {
          id: "_yellow-musk-zombie",
          color: "#566142",
        },
        {
          id: "_yellow-musk-zombie",
          variant: "fleur",
          color: "#566142",
        },
        {
          id: "_yellow-musk-zombie",
          color: "#B89250",
        },
        {
          id: "_yellow-musk-zombie",
          variant: "fleur",
          color: "#B89250",
        },
        {
          id: "_yellow-musk-zombie",
          color: "#BC5D8C",
        },
        {
          id: "_yellow-musk-zombie",
          variant: "fleur",
          color: "#BC5D8C",
        },
      ],
    },
    informations: ["3 zombies pop au 1er tour", "3 zombies au 2eme tour"],
  },
  {
    name: "Zalkoré",
    id: 74,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Nangaloré",
      mapMarker: "NG2",
    },
    ennemies: {
      "1": [
        {
          id: "_zalkore",
          color: "#85BE43",
        },
        {
          id: "_eblis",
          color: "#B66F40",
        },
        {
          id: "_eblis",
          color: "#31384D",
        },
        {
          id: "_eblis",
          color: "#5F9EBF",
        },
        {
          id: "_meme-poupou",
          color: "#AF512B",
        },
        {
          id: "_flesh-golem",
          color: "#814F3D",
          inactive: true,
        },
        {
          id: "will-o--wisp",
          color: "#76D8DB",
          inactive: true,
        },
        {
          id: "will-o--wisp",
          color: "#CC61C2",
          inactive: true,
        },
        {
          id: "will-o--wisp",
          color: "#E3BA50",
          inactive: true,
        },
        {
          id: "_chaudron",
          inactive: true,
        },
      ],
    },
    youtubeId: "Ud7e2Qvm5Mg",
  },
  {
    name: "Treant",
    id: 75,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC6",
    },
    ennemies: {
      "1": [
        {
          id: "_treant",
          color: "#E6D645",
        },
        {
          id: "_treant-weak-spot",
          variant: "3",
          color: "#fff300",
        },
        {
          id: "_treant-weak-spot",
          variant: "2",
          color: "#0015ff",
        },
        {
          id: "_treant-weak-spot",
          variant: "1",
          color: "#fd0000",
        },
        {
          id: "_zombie-triceratops",
          color: "#A8943F",
        },
        {
          id: "_zombie-triceratops",
          color: "#905954",
        },
        {
          id: "zombie",
          color: "#5fd1e4",
        },
        {
          id: "zombie",
          color: "#b1ed66",
        },
        {
          id: "zombie",
          color: "#fdef52",
        },
      ],
    },
    youtubeId: "n8bmE76sETo",
  },
  {
    name: "Le roi des plumes",
    id: 76,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O13",
    },
    ennemies: {
      "1": [
        {
          id: "_king-of-feathers",
          color: "#93dc1e",
        },
        {
          id: "_deinonychus",
          color: "#30850e",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#d52c06",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#30616C",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#B2457B",
          inactive: true,
        },
      ],
    },
    youtubeId: "Yx-QqEc2Feg",
  },
  {
    name: "Grotte monstres de Su",
    id: 77,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC7",
    },
    ennemies: {
      "1": [
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
        "_su-monster",
      ],
    },
  },
  {
    name: "Epreuve de la Veuve",
    id: 78,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC8",
    },
    ennemies: {
      "1": [
        { id: "_widow-zombie", variant: "1" },
        { id: "_widow-zombie", variant: "2", inactive: true },
        { id: "_widow-zombie", variant: "3", inactive: true },
        { id: "_widow-zombie", variant: "4", inactive: true },
        { id: "_widow-zombie", variant: "5", inactive: true },
        { id: "_widow-zombie", variant: "6", inactive: true },
      ],
    },
  },
  {
    name: "Epreuve de Peggy Mortecloche",
    id: 79,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Jungle du Chult",
      mapMarker: "JC9",
    },
    ennemies: {
      "1": [
        { id: "_la-mort", variant: "1" },
        { id: "_le-temps", variant: "2", inactive: true },
        { id: "_le-bon", variant: "3", inactive: true },
        { id: "_la-folie", variant: "4", inactive: true },
      ],
    },
  },
  {
    name: "Gargouilles (falaises)",
    id: 80,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O1",
    },
    ennemies: {
      "1": ["gargoyle"],
    },
  },
  {
    name: "Aléatoire : Stirges",
    id: 81,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O97",
    },
    ennemies: {
      "1": [
        {
          id: "stirge",
          variant: "1",
          color: "#bd3333",
        },
        {
          id: "stirge",
          variant: "1",
          color: "#0b1e4f",
        },
        {
          id: "stirge",
          variant: "1",
          color: "#055f93",
        },
        {
          id: "stirge",
          variant: "1",
          color: "#db81f1",
        },
        {
          id: "stirge",
          variant: "2",
          color: "#bd3333",
        },
        {
          id: "stirge",
          variant: "2",
          color: "#0b1e4f",
        },
        {
          id: "stirge",
          variant: "2",
          color: "#055f93",
        },
        {
          id: "stirge",
          variant: "2",
          color: "#db81f1",
        },
        {
          id: "swarm-of-bats",
          color: "#C64C38",
        },
        {
          id: "swarm-of-bats",
          color: "#7D9D85",
        },
        {
          id: "swarm-of-bats",
          color: "#3D444A",
        },
      ],
    },
    loots: ["Roll table"],
    youtubeId: "n8bmE76sETo",
  },
  {
    name: "Aléatoire : Assassin vines",
    id: 82,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O98",
    },
    ennemies: {
      "1": [
        {
          id: "_assassin-vine",
          color: "#699846",
        },
        {
          id: "_assassin-vine",
          color: "#5E4737",
        },
        {
          id: "_yellow-musk-creeper",
          color: "#F4ED37",
        },
      ],
    },
    loots: ["Roll table"],
    youtubeId: "l6pwrEnOUSA",
  },
  {
    name: "Aléatoire : Gargouilles",
    id: 83,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O99",
    },
    ennemies: {
      "1": [
        { id: "gargoyle", color: "#D7AB38" },
        { id: "gargoyle", color: "#6F5236" },
        { id: "gargoyle", color: "#DDEEF9" },
        { id: "gargoyle", color: "#555554" },
        { id: "gargoyle", color: "#65aaca" },
      ],
    },
    informations: ["Arrête le combat après 2 morts ou 50%"],
    loots: ["Roll table"],
    youtubeId: "GMXiYs-wi3A",
  },
  {
    name: "Sanctuaire de Kubazan",
    id: 84,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O3",
    },
    ennemies: {
      "1": [{ id: "_froghemoth", color: "#85A553" }],
    },
    informations: ["Est dans le livre de Volo", "Grosse vulnérabilité à la foudre"],
    youtubeId: "UFJiNIyrTXo",
  },
  {
    name: "Sanctuaire de Shagambi",
    id: 85,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O4",
    },
    ennemies: {
      "1": [
        { id: "_kamadan", color: "#FAF46D" },
        { id: "_kamadan", color: "#B96924" },
      ],
    },
    youtubeId: "hJnG5tAVbH8",
  },
  {
    name: "Sanctuaire de Shagambi",
    id: 86,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O4D",
    },
    ennemies: {
      "1": [
        { id: "_clay-gladitator", color: "#B69C53" },
        { id: "_clay-gladitator", color: "#6C89A1" },
        { id: "_clay-gladitator", color: "#5A8045" },
        { id: "_clay-gladitator", color: "#8E3A34" },
      ],
    },
    youtubeId: "hJnG5tAVbH8",
  },
  {
    name: "Sacrifice du feu (vegépygmés)",
    id: 87,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O5",
    },
    ennemies: {
      "1": [
        { id: "_vegepygmy", variant: "1" },
        { id: "_vegepygmy", variant: "2" },
        { id: "_vegepygmy", variant: "3" },
        { id: "_vegepygmy", variant: "4" },
        { id: "_vegepygmy", variant: "5" },
        { id: "_vegepygmy", variant: "6" },
        { id: "_vegepygmy", variant: "7" },
        { id: "_vegepygmy", variant: "8" },
        { id: "_vegepygmy-chief" },
        { id: "_vegepygmy-thorny" },
      ],
    },
    loots: ["Roll table"],
    youtubeId: "QnX4rkyygOg",
  },
  {
    name: "Sanctuaire de Moa",
    id: 88,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O6A",
    },
    ennemies: {
      "1": [
        { id: "_jaculi", color: "#5D495C" },
        { id: "_jaculi", color: "#62779A" },
        { id: "_jaculi", color: "#B99D60" },
        { id: "_jaculi", color: "#995245" },
        { id: "_jaculi", color: "#8F905A" },
      ],
    },
    youtubeId: "8Q7cioftmKs",
  },
  {
    name: "Sanctuaire de Moa",
    id: 89,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O6C",
    },
    ennemies: {
      "1": [{ id: "_statue-archer", variant: "x12", shouldHideInInitiativeTracker: true }],
    },
    environmentTurnInitiative: "20",
  },
  {
    name: "Sanctuaire de Nangnang",
    id: 91,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O18",
    },
    ennemies: {
      "1": [
        { id: "_grung-elite-warrior", variant: "chef", color: "yellow" },
        { id: "_grung-elite-warrior", variant: "toit", color: "red" },
        { id: "_grung-elite-warrior", variant: "1", color: "orange" },
        { id: "_grung-elite-warrior", variant: "2", color: "orange" },
        { id: "_grung-elite-warrior", variant: "3", color: "orange" },
        { id: "_grung-elite-warrior", variant: "4", color: "orange" },
        { id: "_grung", variant: "toit 11", color: "green" },
        { id: "_grung", variant: "toit 10", color: "green" },
        { id: "_grung", variant: "toit 9", color: "green" },
        { id: "_grung", variant: "toit 8", color: "green" },
        { id: "_grung", variant: "toit 5", color: "green" },
        { id: "_grung", variant: "toit 6", color: "green" },
        { id: "_grung", variant: "toit 7", color: "green" },
        { id: "_grung", variant: "1", color: "green" },
        { id: "_grung", variant: "2", color: "green" },
        { id: "_grung", variant: "3", color: "green" },
        { id: "_grung", variant: "4", color: "green" },
        { id: "_hadrosaurus", color: "blue" },
      ],
    },
    youtubeId: "2GX9lVHfnxs",
  },
  {
    name: "Arbre déraciné",
    id: 92,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O7",
    },
    ennemies: {
      "1": ["assassin"],
    },
    informations: [
      "1ere attaque : gros dégats",
      "Se cache après chaque attaque (jet Discrétion DD 15, résultat = DD perception à réussir)",
      "Se rend a 50% PV",
    ],
    youtubeId: "eVJSMUViEWw",
  },
  {
    name: "Sanctuaire de Unkh",
    id: 93,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O8",
    },
    ennemies: {
      "1": [
        {
          id: "ghast",
          color: "#d3bf69",
        },
        {
          id: "ghast",
          variant: "homme",
          color: "#1fa483",
        },
        {
          id: "ghast",
          variant: "femme",
          color: "#8dd549",
        },
        {
          id: "ghast",
          variant: "homme",
          color: "#A0A667",
        },
      ],
    },
    youtubeId: "n9KsWzdxi4Y",
  },
  {
    name: "Sanctuaire de Wongo",
    id: 94,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O12B",
    },
    ennemies: {
      "1": [
        {
          id: "steam-mephit",
          color: "#D467D6",
          variant: "1",
        },
        {
          id: "steam-mephit",
          color: "#D467D6",
          variant: "2",
        },
        {
          id: "steam-mephit",
          color: "#273039",
          variant: "1",
        },
        {
          id: "steam-mephit",
          color: "#273039",
          variant: "2",
        },
        {
          id: "steam-mephit",
          color: "#D4E1D8",
          variant: "1",
        },
        {
          id: "steam-mephit",
          color: "#D4E1D8",
          variant: "2",
        },
      ],
    },
    youtubeId: "LV1ONUee-Fg",
  },
  {
    name: "Sanctuaire de Wongo",
    id: 95,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O12C",
    },
    ennemies: {
      "1": [
        { id: "_su-monster", variant: "1" },
        { id: "_su-monster", variant: "2" },
        { id: "_su-monster", variant: "3" },
        { id: "_su-monster", variant: "4" },
        { id: "_su-monster", variant: "5" },
      ],
    },
    youtubeId: "l6pwrEnOUSA",
  },
  {
    name: "Sanctuaire de Obo'Laka",
    id: 96,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O19",
    },
    ennemies: {
      "1": [
        { id: "_zorbo-acid", variant: "" },
        { id: "_zorbo", variant: "1" },
        { id: "_zorbo", variant: "2" },
        { id: "_zorbo", variant: "3" },
        { id: "_zorbo", variant: "4" },
      ],
    },
    youtubeId: "XwCayTrPMYI",
  },
  {
    name: "Aléatoire : Yuan-ti (patrouille)",
    id: 97,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O99",
    },
    ennemies: {
      "1": [
        { id: "yuan-ti-malison-type-1", color: "#76ea04" },
        { id: "yuan-ti-malison-type-2", color: "#faed3e" },
        { id: "yuan-ti-malison-type-3", color: "#8da2ef" },
        { id: "yuan-ti-infiltrator", color: "#092a6e" },
        { id: "yuan-ti-infiltrator", color: "#602803" },
      ],
    },
    youtubeId: "HOmjkQ_3W5Q",
  },
  {
    name: "Porte principale",
    id: 99,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F1",
    },
    ennemies: {
      "1": [
        { id: "yuan-ti-malison-type-1", color: "#CBDA97", variant: "Nahth" },
        { id: "_yuan-ti-broodguard", color: "#638880", variant: "1" },
        { id: "_yuan-ti-broodguard", color: "#8F6F61", variant: "1" },
        { id: "_yuan-ti-broodguard", color: "#BBA66F", variant: "1" },
        { id: "_yuan-ti-broodguard", color: "#5F667A", variant: "1" },
      ],
    },
    extraZonesEnnemies: ["F2"],
    youtubeId: "HOmjkQ_3W5Q",
  },
  {
    name: "Salle de la guerre",
    id: 100,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F2",
    },
    ennemies: {
      "1": [
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Soakosh" },
        { id: "_yuan-ti-broodguard", color: "#638880", variant: "2" },
        { id: "_yuan-ti-broodguard", color: "#8F6F61", variant: "2" },
        { id: "_yuan-ti-broodguard", color: "#BBA66F", variant: "2" },
        { id: "_yuan-ti-broodguard", color: "#5F667A", variant: "2" },
        { id: "basilisk", color: "#B29378", variant: "" },
        { id: "basilisk", color: "#538A99", variant: "" },
        { id: "triceratops", color: "#668a14", variant: "", inactive: true },
      ],
    },
    extraZonesEnnemies: ["F1"],
    youtubeId: "HOmjkQ_3W5Q",
  },
  {
    name: "Quartiers de Fenthaza",
    id: 102,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F5",
    },
    ennemies: {
      "1": [
        { id: "_yuan-ti-nightmare-speaker", color: "#D37040", variant: "Fenthaza", inactive: true },
        { id: "air-elemental", color: "#C6E5D4", variant: "", inactive: true },
        { id: "yuan-ti-malison-type-2", color: "#793A2B", variant: "" },
        { id: "yuan-ti-malison-type-2", color: "#745C74", variant: "" },
      ],
    },
    extraZonesEnnemies: ["F6"],
    youtubeId: "n9KsWzdxi4Y",
  },
  {
    name: "Chambre sacrificielle",
    id: 103,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F6",
    },
    ennemies: {
      "1": [
        { id: "_yuan-ti-broodguard", color: "#638880", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#8F6F61", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#BBA66F", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#5F667A", variant: "" },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
        { id: "_singing-skull", color: "#000", variant: "", inactive: true, fixedInitiative: -10 },
      ],
    },
    extraZonesEnnemies: ["F5"],
    youtubeId: "n9KsWzdxi4Y",
  },
  {
    name: "Oracle maléfique",
    id: 104,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F7",
    },
    ennemies: {
      "1": [
        { id: "_yuan-ti-priest", color: "#DCBB54", variant: "" },
        { id: "_yuan-ti-priest", color: "#56623D", variant: "" },
        { id: "_yuan-ti-priest", color: "#5E7AAF", variant: "" },
      ],
    },
    youtubeId: "5Y7oXb_Vmsc",
  },
  {
    name: "Harem",
    id: 105,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F10",
    },
    ennemies: {
      "1": [
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#864472", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#658DC7", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#509F4C", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Chauve" },
        { id: "_yuan-ti-pureblood", color: "#864472", variant: "Chauve" },
        { id: "_yuan-ti-pureblood", color: "#658DC7", variant: "Chauve" },
        { id: "_yuan-ti-pureblood", color: "#509F4C", variant: "Chauve" },
        { id: "_yuan-ti-broodguard", color: "#638880", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#8F6F61", variant: "" },
      ],
    },
    youtubeId: "KPSVPFwOLyE",
  },
  {
    name: "Salle du trône (Sekelok)",
    id: 106,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F11",
    },
    ennemies: {
      "1": [
        { id: "_ras-nsi", color: "#e3320a", variant: "", inactive: true },
        { id: "_sekelok", color: "#745C74", variant: "" },
        { id: "yuan-ti-malison-type-1", color: "#DCBB54", variant: "" },
        { id: "yuan-ti-malison-type-1", color: "#56623D", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#638880", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#8F6F61", variant: "" },
        { id: "_yuan-ti-broodguard", color: "#BBA66F", variant: "" },
        { id: "ghoul", variant: "homme", color: "#1fa483", inactive: true },
        { id: "ghoul", variant: "femme", color: "#8dd549", inactive: true },
        { id: "ghoul", variant: "homme", color: "#A0A667", inactive: true },
        { id: "ghoul", variant: "femme", color: "#1fa483", inactive: true },
      ],
    },
    youtubeId: "m-1S1V1PZHA",
  },
  {
    name: "Ras Nsi",
    id: 118,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F11 / F12",
    },
    ennemies: {
      "1": [
        { id: "_ras-nsi", color: "#e3320a", variant: "" },
        { id: "ghoul", variant: "f invoqué", color: "#8dd549", inactive: true },
        { id: "ghoul", variant: "h invoqué", color: "#A0A667", inactive: true },
        { id: "ghoul", variant: "f invoqué", color: "#1fa483", inactive: true },
      ],
    },
    youtubeId: "R3ShTCWDlGM",
  },
  {
    name: "Réserve",
    id: 108,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F13",
    },
    ennemies: {
      "1": [{ id: "giant-constrictor-snake", color: "#064c0b", variant: "" }],
    },
    youtubeId: "sd1Otp7s1Fk",
  },
  {
    name: "Distillerie de venin",
    id: 109,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F14",
    },
    ennemies: {
      "1": [
        { id: "_xopal", color: "#658DC7" },
        { id: "zombie", color: "#aad09a" },
        { id: "zombie", color: "#57abbb" },
        { id: "zombie", color: "#d3bf69" },
        { id: "zombie", color: "#BC5D8C", variant: "plante" },
        { id: "zombie", color: "#B89250", variant: "plante" },
      ],
    },
    youtubeId: "5iMeaTItPhE",
  },
  {
    name: "Fosse aux serpents",
    id: 110,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F15",
    },
    ennemies: {
      "1": [{ id: "swarm-of-venomous-snakes", color: "#000", variant: "" }],
    },
    youtubeId: "8Q7cioftmKs",
  },
  {
    name: "Bains de sang",
    id: 111,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F16",
    },
    ennemies: {
      "1": [
        { id: "yuan-ti-malison-type-2", color: "#5E7AAF", variant: "" },
        { id: "yuan-ti-malison-type-2", color: "#DCBB54", variant: "" },
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#864472", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#658DC7", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#509F4C", variant: "Cheveux" },
      ],
    },
    extraZonesEnnemies: ["F17"],
    youtubeId: "QnX4rkyygOg",
  },
  {
    name: "Sauna",
    id: 112,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F17",
    },
    ennemies: {
      "1": [
        { id: "yuan-ti-malison-type-1", color: "#56623D", variant: "Yahru" },
        { id: "yuan-ti-malison-type-1", color: "#5E7AAF", variant: "" },
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Cheveux" },
      ],
    },
    youtubeId: "QnX4rkyygOg",
  },
  {
    name: "Nids des yuan-ti",
    id: 113,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F18",
    },
    ennemies: {
      "1": [
        { id: "yuan-ti-malison-type-1", color: "#56623D", variant: "" },
        { id: "yuan-ti-malison-type-1", color: "#5E7AAF", variant: "" },
        { id: "yuan-ti-malison-type-2", color: "#793A2B", variant: "" },
        { id: "yuan-ti-malison-type-2", color: "#745C74", variant: "" },
        { id: "yuan-ti-malison-type-3", color: "#DCBB54", variant: "" },
        { id: "yuan-ti-malison-type-3", color: "#CBDA97", variant: "" },
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Chauve" },
        { id: "_yuan-ti-pureblood", color: "#864472", variant: "Chauve" },
        { id: "_yuan-ti-pureblood", color: "#D37040", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#864472", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#658DC7", variant: "Cheveux" },
        { id: "_yuan-ti-pureblood", color: "#509F4C", variant: "Cheveux" },
      ],
    },
    youtubeId: "l6pwrEnOUSA",
  },
  {
    name: "Grotte des esclaves (T-REX)",
    id: 114,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F19",
    },
    ennemies: {
      "1": [
        { id: "_tyrannosaurus-zombie", color: "#efc0d8", variant: "" },
        { id: "zombie", color: "#aad09a", inactive: true },
        { id: "zombie", color: "#57abbb", inactive: true },
        { id: "zombie", color: "#d3bf69", inactive: true },
        { id: "zombie", color: "#BC5D8C", variant: "plante", inactive: true },
        { id: "zombie", color: "#B89250", variant: "plante", inactive: true },
        { id: "zombie", variant: "plante", color: "#566142", inactive: true },
      ],
    },
    youtubeId: "8MPw7yueLEE",
  },
  {
    name: "Antre de l'hydre",
    id: 116,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Fanum du serpent nocturne",
      mapMarker: "F21",
    },
    ennemies: {
      "1": [
        { id: "_xopal", color: "#56623D", variant: "Seringue man" },
        { id: "yuan-ti-malison-type-3", color: "#5E7AAF", variant: "Issar" },
        { id: "hydra", color: "#47810f", variant: "" },
      ],
    },
    youtubeId: "Yx-QqEc2Feg",
  },
  {
    name: "Artus VS géants de givre",
    id: 117,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Omu",
      mapMarker: "O100",
    },
    ennemies: {
      "1": [
        { id: "frost-giant", color: "#F6F4C6", variant: "Drufi" },
        { id: "frost-giant", color: "#D1F1FB" },
        { id: "winter-wolf", color: "#7C5336" },
        { id: "winter-wolf", color: "#87B3B9" },
        { id: "_artus-cimber", color: "#242F3E" },
        {
          id: "_valindra-shadowmantle",
          color: "#000",
          variant: "",
          shouldHideInInitiativeTracker: true,
        },
      ],
    },
    youtubeId: "C5LWRU_RyBg",
  },
  {
    name: "Gargouilles gardiennes",
    id: 245,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T45",
    },
    ennemies: {
      "1": [
        { id: "_giant-four-armed-gargoyle", color: "#D7AB38" },
        { id: "_giant-four-armed-gargoyle", color: "#6F5236" },
        { id: "_giant-four-armed-gargoyle", color: "#DDEEF9" },
        { id: "_giant-four-armed-gargoyle", color: "#555554" },
      ],
    },
    youtubeId: "2nmn1AkRsbE",
  },
  {
    name: "Oubliettes",
    id: 257,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T57",
    },
    ennemies: {
      "1": [
        { id: "Otyugh", color: "#CAB366" },
        { id: "_keshma-al-wazir", color: "", variant: "" },
      ],
    },
    youtubeId: "Mr-T13aG6iE",
  },
  {
    name: "Base de la cascade",
    id: 264,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T64",
    },
    ennemies: {
      "1": [{ id: "Aboleth", color: "#723B4C" }],
    },
    youtubeId: "EnKmg16Zqkc",
  },
  {
    name: "Gardiens de la tombe",
    id: 200,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T0",
    },
    ennemies: {
      "1": [
        { id: "_tomb-guardian", color: "#AF706E" },
        { id: "_tomb-guardian", color: "#C9D4D9" },
        { id: "_tomb-guardian", color: "#C3A065" },
      ],
    },
    youtubeId: "GMXiYs-wi3A",
  },
  {
    name: "Avertissement d'Acererak",
    id: 90,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T1",
    },
    ennemies: {
      "1": [
        { id: "gargoyle", color: "#D7AB38" },
        { id: "gargoyle", color: "#6F5236" },
        { id: "gargoyle", color: "#DDEEF9" },
        { id: "gargoyle", color: "#555554" },
        { id: "gargoyle", color: "#65aaca" },
        {
          id: "_king-of-feathers",
          color: "#93dc1e",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#30850e",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#d52c06",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#30616C",
          inactive: true,
        },
        {
          id: "_deinonychus",
          color: "#B2457B",
          inactive: true,
        },
        { id: "nalfeshnee", color: "#479BAD", inactive: true },
      ],
    },
    youtubeId: "L9dhkINF5Vk",
  },
  {
    name: "Couloir piégé",
    id: 205,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T5",
    },
    ennemies: {
      "1": [{ id: "shadow-demon", color: "#334355", variant: "" }],
    },
    youtubeId: "5Y7oXb_Vmsc",
  },
  {
    name: "Grand escalier",
    id: 207,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T7",
    },
    ennemies: {
      "1": [
        { id: "_tomb-dwarf", color: "#66534B", variant: "" },
        { id: "_skeleton-key", color: "#D0C3A7", variant: "" },
      ],
    },
    youtubeId: "2GX9lVHfnxs",
  },
  {
    name: "Tombe d'Obo'laka",
    id: 210,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T10",
    },
    ennemies: {
      "1": [
        { id: "wight", color: "#fb7100", variant: "1" },
        { id: "wight", color: "#ff0000", variant: "1" },
        { id: "wight", color: "#0525c3", variant: "1" },
        { id: "wight", color: "#fb7100", variant: "2" },
        { id: "wight", color: "#ff0000", variant: "2" },
        { id: "wight", color: "#0525c3", variant: "2" },
      ],
    },
    youtubeId: "KwlVP3IfSLA",
  },
  {
    name: "Tombe de Moa",
    id: 214,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T14",
    },
    ennemies: {
      "1": [
        { id: "_nepartak", color: "#80CA8F", variant: "" },
        { id: "_swarm-of-undead-spiders", color: "#98755C", variant: "1", inactive: true },
        { id: "_swarm-of-undead-spiders", color: "#98755C", variant: "2", inactive: true },
        { id: "_swarm-of-undead-spiders", color: "#DFD9C6", variant: "", inactive: true },
        { id: "_swarm-of-undead-spiders", color: "#4B618C", variant: "", inactive: true },
        { id: "_swarm-of-undead-spiders", color: "#62D8D2", variant: "", inactive: true },
        { id: "_swarm-of-undead-spiders", color: "#9BCA4E", variant: "", inactive: true },
      ],
    },
    informations: ["Les 6 nuées sortent des galeries des murs au début du round 2."],
    youtubeId: "G2jwtYdYVhg",
  },
  {
    name: "Tombe de Wongo",
    id: 216,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T16",
    },
    ennemies: {
      "1": [{ id: "_wongo-mummy", color: "#8B7855", variant: "" }],
    },
    youtubeId: "zp8ZlBUGdgs",
  },
  {
    name: "Cascade souterraine",
    id: 217,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T17",
    },
    ennemies: {
      "1": [{ id: "mimic", color: "#8F8171", variant: "" }],
    },
    youtubeId: "QnX4rkyygOg",
  },
  {
    name: "Fausse tombe",
    id: 220,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T20",
    },
    ennemies: {
      "1": [
        { id: "_skeleton-key", color: "#D0C3A7", variant: "" },
        { id: "_wine-weird", color: "#971c2c", variant: "1", inactive: true },
        { id: "_wine-weird", color: "#971c2c", variant: "2", inactive: true },
        { id: "_wine-weird", color: "#971c2c", variant: "3", inactive: true },
      ],
    },
    informations: [
      "Tour 3 : déplacement des sybilles qui sont invisibles",
      "Tour 12 : eau jusq'au plafond, règles de combat sous marin et respiration",
    ],
    youtubeId: "2staFuc00xo",
  },
  {
    name: "Porte aux zombies",
    id: 221,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T21",
    },
    ennemies: {
      "1": [
        { id: "zombie", color: "#9ae3ae", variant: "" },
        { id: "zombie", color: "#00e4e4", variant: "" },
        { id: "zombie", color: "#cda40e", variant: "" },
      ],
    },
    youtubeId: "2GX9lVHfnxs",
  },
  {
    name: "Tombe de Papazotl",
    id: 222,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T22",
    },
    ennemies: {
      "1": [
        { id: "skeleton", color: "#57444A", variant: "hache", fixedInitiative: 14 },
        { id: "skeleton", color: "#636965", variant: "hache", fixedInitiative: 14 },
        { id: "skeleton", color: "#63544A", variant: "serpe", fixedInitiative: 14 },
        { id: "skeleton", color: "#545E3D", variant: "serpe", fixedInitiative: 14 },
        { id: "skeleton", color: "#997B46", variant: "masse", fixedInitiative: 14 },
        { id: "skeleton", color: "#89AFB0", variant: "masse", fixedInitiative: 14 },
        { id: "skeleton", color: "#60798F", variant: "epee bouclier", fixedInitiative: 14 },
        { id: "skeleton", color: "#CCC0A5", variant: "rien", fixedInitiative: 14 },
        { id: "skeleton", color: "#fa8053", variant: "epee bouclier", fixedInitiative: 14 },
        { id: "skeleton", color: "#fa8053", variant: "lance", fixedInitiative: 14 },
        { id: "skeleton", color: "#fa8053", variant: "arc 1", fixedInitiative: 14 },
        { id: "skeleton", color: "#fa8053", variant: "arc 2", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "1", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "2", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "3", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "4", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "5", fixedInitiative: 14 },
        { id: "_glass-cauldron", color: "", variant: "6", fixedInitiative: 14 },
        { id: "_shield-hunter", color: "", variant: "", fixedInitiative: 20 },
      ],
    },
    informations: [
      "+1 squelette par chaudron par tour",
      "Le combat s'arrête si quelqu'un s'incline devant la statue sans tête",
    ],
    youtubeId: "zp8ZlBUGdgs",
  },
  {
    name: "Génie en bouteille",
    id: 223,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T23",
    },
    ennemies: {
      "1": [{ id: "_keshma-al-wazir", color: "", variant: "" }],
    },
    youtubeId: "ZNKZYLdnJHQ",
  },
  {
    name: "Tombe de Nangnang",
    id: 224,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T24",
    },
    ennemies: {
      "1": [{ id: "gray-slaad", color: "#CBC7BF", variant: "" }],
    },
    youtubeId: "5Y7oXb_Vmsc",
  },
  {
    name: "Bassin de divination",
    id: 225,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T25",
    },
    ennemies: {
      "1": [{ id: "_tomb-guardian", color: "#AF706E" }],
    },
    youtubeId: "GMXiYs-wi3A",
  },
  {
    name: "Forge des nains de la tombe",
    id: 227,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T27",
    },
    ennemies: {
      "1": [
        { id: "_tomb-dwarf", color: "#3C475E", variant: "hache" },
        { id: "_tomb-dwarf", color: "#7D6458", variant: "hache" },
        { id: "_tomb-dwarf", color: "#544964", variant: "marteau chauve" },
        { id: "_tomb-dwarf", color: "#45517E", variant: "marteau chauve" },
        { id: "_tomb-dwarf", color: "#5B4D68", variant: "marteau cheveux" },
        { id: "_tomb-guardian", color: "#AF706E", inactive: true },
      ],
    },
    informations: ["Au tour 2, le gardien de la tombe sors de la vierge de fer"],
    youtubeId: "t4nfHGBrVkQ",
  },
  {
    name: "Bureau de Flétri",
    id: 228,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T28",
    },
    ennemies: {
      "1": [{ id: "_withers", color: "", variant: "" }],
    },
    youtubeId: "k9H-qtO2E8I",
  },
  {
    name: "Couloirs refléchis",
    id: 231,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T31",
    },
    ennemies: {
      "1": [
        { id: "_tomb-dwarf", color: "#7D6458", variant: "hache" },
        { id: "_tomb-dwarf", color: "#45517E", variant: "marteau chauve" },
        { id: "_tomb-dwarf", color: "#5B4D68", variant: "marteau cheveux" },
      ],
    },
    youtubeId: "GMXiYs-wi3A",
  },
  {
    name: "Tombe de Papazotl (skeleton)",
    id: 235,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T35",
    },
    ennemies: {
      "1": [{ id: "_skeleton-key", color: "#D0C3A7", variant: "" }],
    },
    youtubeId: "zp8ZlBUGdgs",
  },
  {
    name: "Piège de la salle tournante",
    id: 238,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T38",
    },
    ennemies: {
      "1": [
        { id: "_tomb-guardian", color: "#AF706E", variant: "" },
        { id: "_rotating-room", color: "", variant: "", fixedInitiative: 10 },
        { id: "_escape-door", color: "", variant: "", fixedInitiative: -10 },
      ],
    },
    youtubeId: "GMXiYs-wi3A",
  },
  {
    name: "Fosse du golem",
    id: 239,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T39",
    },
    ennemies: {
      "1": [{ id: "clay-golem", color: "rgb(0 224 255 / 0.9)", variant: "" }],
    },
    youtubeId: "2nmn1AkRsbE",
  },
  {
    name: "Gardiens de tombe enchaînés",
    id: 241,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T41",
    },
    ennemies: {
      "1": [
        { id: "_spiked-tomb-guardian", color: "#AF706E", variant: "" },
        { id: "_spiked-tomb-guardian", color: "#C9D4D9", variant: "" },
        { id: "_guardian-chain", color: "#000", variant: "", fixedInitiative: -10 },
      ],
    },
    youtubeId: "oVZ8KGtZtwY",
  },
  {
    name: "Tombe de Kubazan",
    id: 242,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T42",
    },
    ennemies: {
      "1": [
        { id: "wraith", color: "#D0562A", variant: "" },
        { id: "wraith", color: "#60E696", variant: "" },
        { id: "wraith", color: "#9C88B1", variant: "" },
        { id: "wraith", color: "#E7AFEB", variant: "" },
      ],
    },
    youtubeId: "k9H-qtO2E8I",
  },
  {
    name: "Caveau de Belcorzh",
    id: 244,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T44",
    },
    ennemies: {
      "1": [
        { id: "_belchorzh", color: "#B7317E", variant: "" },
        { id: "_magnetic-sphere", color: "", variant: "", fixedInitiative: -10 },
      ],
    },
    informations: [
      "Les rayons peuvent toucher les joueurs KO !",
      "Sol glissant : JdS DEX 10à chaque déplacement ou au sol",
      "Sphère aimantée : Fleches désavantage, attire personnages en armur et coince les armes qui le frapent.",
    ],
    youtubeId: "8P2gQlpGso0",
  },
  {
    name: "Gardiennes gargouilles",
    id: 245,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T45",
    },
    ennemies: {
      "1": [
        { id: "_giant-four-armed-gargoyle", color: "#02ffff", variant: "" },
        { id: "_giant-four-armed-gargoyle", color: "#77420d", variant: "" },
        { id: "_giant-four-armed-gargoyle", color: "#5c5c5c", variant: "" },
        { id: "_giant-four-armed-gargoyle", color: "#ff7200", variant: "" },
      ],
    },
    youtubeId: "",
  },
  {
    name: "Tombe de Shagambi",
    id: 248,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T48",
    },
    ennemies: {
      "1": [{ id: "_terracotta-warrior", color: "", variant: "48" }],
    },
    youtubeId: "2rcckLnrAbg",
  },
  {
    name: "Labyrinthe de la mort",
    id: 249,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T49",
    },
    ennemies: {
      "1": [
        { id: "_bodak", color: "#d6b263", variant: "" },
        { id: "_bodak", color: "#4e240d", variant: "" },
        { id: "_bodak", color: "#272687", variant: "" },
      ],
    },
    youtubeId: "7xumTpFbTvw",
  },
  {
    name: "Miroir d'emprisonnement",
    id: 250,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T50",
    },
    ennemies: {
      "1": [
        { id: "invisible-stalker", color: "#50a9b8", variant: "", inactive: true },
        {
          id: "_zaal",
          color: "#754606",
          variant: "attaque pas si zaal libéré",
          inactive: true,
        },
        {
          id: "troll-limb",
          color: "#635951",
          variant: "",
          inactive: true,
        },
        {
          id: "troll-limb",
          color: "#635951",
          variant: "",
          inactive: true,
        },
        {
          id: "troll-limb",
          color: "#635951",
          variant: "",
          inactive: true,
        },
        {
          id: "troll-limb",
          color: "#635951",
          variant: "",
          inactive: true,
        },
        { id: "_yraggath", color: "#635951", variant: "", inactive: true },
        { id: "_giant-four-armed-gargoyle", color: "#e3711d", variant: "", inactive: true },
        { id: "stirge", color: "#ed6363", variant: "", inactive: true },
      ],
    },
    youtubeId: "i-ZdUvk9xXw",
  },
  {
    name: "Salle du trône",
    id: 252,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T52",
    },
    ennemies: {
      "1": [{ id: "_zombie-hydra", color: "#37810f", variant: "" }],
    },
    youtubeId: "u3kzCQ4Klc0",
  },
  {
    name: "Tombe d'Unkh",
    id: 255,
    scenario: "La tombe de l'annihilation",
    location: {
      name: "Tombeau des neuf dieux",
      mapMarker: "T55",
    },
    ennemies: {
      "1": [
        { id: "minotaur-skeleton", color: "#c8c4c4", variant: "1" },
        { id: "minotaur-skeleton", color: "#774522", variant: "1" },
        { id: "minotaur-skeleton", color: "#775d4f", variant: "1" },
        { id: "minotaur-skeleton", color: "#c8c4c4", variant: "2" },
        { id: "minotaur-skeleton", color: "#774522", variant: "2" },
        { id: "minotaur-skeleton", color: "#775d4f", variant: "2" },
        { id: "minotaur-skeleton", color: "#c8c4c4", variant: "3" },
        { id: "minotaur-skeleton", color: "#774522", variant: "3" },
        { id: "minotaur-skeleton", color: "#c8c4c4", variant: "4" },
        { id: "minotaur-skeleton", color: "#774522", variant: "4" },
        { id: "minotaur-skeleton", inactive: true },
        { id: "minotaur-skeleton", inactive: true },
        { id: "minotaur-skeleton", inactive: true },
        { id: "minotaur-skeleton", inactive: true },
        { id: "minotaur-skeleton", inactive: true },
      ],
    },
    youtubeId: "w17c4tGcqn0",
  },
];
