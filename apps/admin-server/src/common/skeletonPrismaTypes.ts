import { Service, Prisma as SkeletonPrisma } from '@timeslotter/skeleton-db';

export type ServiceWithUnit = Service &
  SkeletonPrisma.ServiceGetPayload<{
    include: {
      unit: true;
    };
  }>;
