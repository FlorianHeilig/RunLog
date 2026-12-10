-- CreateEnum
CREATE TYPE "RunCategory" AS ENUM ('road', 'trail');

-- AlterTable
ALTER TABLE "runs" ADD COLUMN     "category" "RunCategory" NOT NULL DEFAULT 'road';
