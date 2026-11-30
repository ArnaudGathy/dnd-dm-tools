-- CreateEnum
CREATE TYPE "SpellBook" AS ENUM ('PHB_2024', 'FORGOTTEN_REALMS');

-- AlterTable
ALTER TABLE "Spell" ADD COLUMN     "book" "SpellBook" NOT NULL DEFAULT 'PHB_2024';

-- Spells from "Forgotten Realms: Heroes of Faerûn" (FRHoF)
UPDATE "Spell" SET "book" = 'FORGOTTEN_REALMS' WHERE "id" IN (
  'alustriel-s-mooncloak',
  'backlash',
  'blade-of-disaster',
  'cacophonic-shield',
  'conjure-constructs',
  'death-armor',
  'deryan-s-helpful-homunculi',
  'dirge',
  'doomtide',
  'elminster-s-effulgent-spheres',
  'elminster-s-elusion',
  'holy-star-of-mystra',
  'laeral-s-silver-lance',
  'simbul-s-synostodweomer',
  'songal-s-elemental-suffusion',
  'spellfire-flare',
  'spellfire-storm',
  'sylune-s-viper',
  'wardaway'
);
