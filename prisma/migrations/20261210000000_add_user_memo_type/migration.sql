-- CreateEnum
CREATE TYPE "MemoType" AS ENUM ('CASH', 'DEBIT');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "memoType" "MemoType" NOT NULL DEFAULT 'CASH';
