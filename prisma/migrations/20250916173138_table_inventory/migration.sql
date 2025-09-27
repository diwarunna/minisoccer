/*
  Warnings:

  - Changed the type of `type` on the `inventories` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "InventoryType" AS ENUM ('FOOD', 'BEVERAGE');

-- AlterTable
ALTER TABLE "inventories" DROP COLUMN "type",
ADD COLUMN     "type" "InventoryType" NOT NULL;
