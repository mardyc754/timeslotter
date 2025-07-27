import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaClient, ServiceExtraRequirement } from '@prisma/client';
import { type ParsedCreateServiceExtraRequirementData } from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class AdminServiceExtraRequirementsService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  public async getAllServiceExtraRequirements() {
    const serviceExtraRequirements =
      await this.prisma.serviceExtraRequirement.findMany();

    return serviceExtraRequirements;
  }

  public async createServiceExtraRequirement(
    data: ParsedCreateServiceExtraRequirementData
  ) {
    const newRequirement = await this.prisma.serviceExtraRequirement.create({
      data
    });

    return newRequirement;
  }

  public async getServiceExtraRequirementById(
    id: ServiceExtraRequirement['id']
  ) {
    const requirement = await this.prisma.serviceExtraRequirement.findUnique({
      where: { id }
    });

    return requirement;
  }

  public async changeServiceExtraRequirementData(
    id: ServiceExtraRequirement['id'],
    data: ParsedCreateServiceExtraRequirementData
  ) {
    const updatedRequirement = await this.prisma.serviceExtraRequirement.update(
      {
        where: { id },
        data
      }
    );

    return updatedRequirement;
  }
}
