-- Rage status moved to localStorage (useRageStatus); the column is unused.
-- AlterTable
ALTER TABLE "Character" DROP COLUMN "isRaging";
