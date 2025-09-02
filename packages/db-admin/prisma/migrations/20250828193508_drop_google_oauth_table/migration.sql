/*
  Warnings:

  - You are about to drop the `GoogleOAuth2Credentials` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "GoogleOAuth2Credentials" DROP CONSTRAINT "GoogleOAuth2Credentials_companyId_fkey";

-- DropTable
DROP TABLE "GoogleOAuth2Credentials";
