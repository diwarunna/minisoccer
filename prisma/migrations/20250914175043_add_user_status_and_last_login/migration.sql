-- AlterTable
ALTER TABLE "users" ADD COLUMN     "lastLogin" TIMESTAMP(3),
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'active',
ALTER COLUMN "emailVerified" SET DEFAULT false,
ALTER COLUMN "role" SET DEFAULT 'user';
