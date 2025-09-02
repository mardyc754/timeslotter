-- CreateTable
CREATE TABLE "VisitExtraRequirement" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "price" MONEY,
    "visitId" INTEGER NOT NULL,

    CONSTRAINT "VisitExtraRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceExtraRequirement" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" VARCHAR(500),
    "price" MONEY,
    "serviceId" INTEGER NOT NULL,

    CONSTRAINT "ServiceExtraRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ServiceToServiceExtraRequirement" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ServiceToServiceExtraRequirement_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "VisitExtraRequirement_visitId_key" ON "VisitExtraRequirement"("visitId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceExtraRequirement_serviceId_key" ON "ServiceExtraRequirement"("serviceId");

-- CreateIndex
CREATE INDEX "_ServiceToServiceExtraRequirement_B_index" ON "_ServiceToServiceExtraRequirement"("B");

-- AddForeignKey
ALTER TABLE "VisitExtraRequirement" ADD CONSTRAINT "VisitExtraRequirement_visitId_fkey" FOREIGN KEY ("visitId") REFERENCES "Visit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceToServiceExtraRequirement" ADD CONSTRAINT "_ServiceToServiceExtraRequirement_A_fkey" FOREIGN KEY ("A") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceToServiceExtraRequirement" ADD CONSTRAINT "_ServiceToServiceExtraRequirement_B_fkey" FOREIGN KEY ("B") REFERENCES "ServiceExtraRequirement"("id") ON DELETE CASCADE ON UPDATE CASCADE;
