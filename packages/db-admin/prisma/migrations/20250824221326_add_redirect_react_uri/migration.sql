/*
  Warnings:

  - Added the required column `googleRedirectUriClientReact` to the `GoogleOAuth2Credentials` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "GoogleOAuth2Credentials" ADD COLUMN     "googleRedirectUriClientReact" VARCHAR(200) NOT NULL;
