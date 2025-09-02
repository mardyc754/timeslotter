/*
  Warnings:

  - You are about to drop the column `googleRedirectUri` on the `GoogleOAuth2Credentials` table. All the data in the column will be lost.
  - You are about to drop the column `googleRedirectUriClientReact` on the `GoogleOAuth2Credentials` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "GoogleOAuth2Credentials" DROP COLUMN "googleRedirectUri",
DROP COLUMN "googleRedirectUriClientReact";
