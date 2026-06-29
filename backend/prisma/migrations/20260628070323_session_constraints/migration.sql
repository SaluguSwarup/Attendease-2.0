/*
  Warnings:

  - A unique constraint covering the columns `[classId,lectureNumber]` on the table `Session` will be added. If there are existing duplicate values, this will fail.
  - Made the column `section` on table `Class` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "DayOfWeek" AS ENUM ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY');

-- AlterTable
ALTER TABLE "Attendance" ALTER COLUMN "method" SET DEFAULT 'AUTO';

-- AlterTable
ALTER TABLE "Class" ALTER COLUMN "section" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Session_classId_lectureNumber_key" ON "Session"("classId", "lectureNumber");
