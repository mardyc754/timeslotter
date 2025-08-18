import { QueryClient, dehydrate } from '@tanstack/react-query';
import { Service } from '@timeslotter/validation-schemas/api/services';

import { service, serviceExtraRequirement } from '@/constants/queryKeys';

import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllServiceExtraRequirements } from '@/api/service-extra-requirements';
import { getAllServices, getServiceById } from '@/api/services';

export const prefetchServiceQuery = async (
  tenantId: string,
  queryClient: QueryClient,
  serviceId: Service['id']
) => {
  const ServiceData = await queryClient.prefetchQuery({
    queryKey: service.find(serviceId),
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler({
        'x-tenant-id': tenantId
      });
      const res = await requestHandler.handle(getServiceById(serviceId));

      return res;
    }
  });
  return ServiceData;
};

export const fetchServiceQuery = async (
  tenantId: string,
  queryClient: QueryClient,
  serviceId: Service['id']
) => {
  const serviceData = await queryClient.fetchQuery({
    queryKey: service.find(serviceId),
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler({
        'x-tenant-id': tenantId
      });

      const res = await requestHandler.handle(getServiceById(serviceId));

      return res;
    }
  });

  return serviceData;
};

export const fetchServiceData = async (
  tenantId: string,
  serviceId: Service['id']
) => {
  const queryClient = new QueryClient();

  const ServiceData = await fetchServiceQuery(tenantId, queryClient, serviceId);

  return {
    dehydratedState: dehydrate(queryClient),
    ServiceData
  };
};

export const prefetchServiceData = async (
  tenantId: string,
  serviceId: Service['id']
) => {
  const queryClient = new QueryClient();

  const serviceData = await prefetchServiceQuery(
    tenantId,
    queryClient,
    serviceId
  );

  return {
    dehydratedState: dehydrate(queryClient),
    serviceData
  };
};

export const fetchAllServicesQuery = async (
  tenantId: string,
  queryClient: QueryClient
) => {
  const serviceData = await queryClient.fetchQuery({
    queryKey: service.all,
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler({
        'x-tenant-id': tenantId
      });

      const res = await requestHandler.handle(getAllServices());

      return res;
    }
  });

  return serviceData ?? [];
};

const fetchAllServiceExtraRequirementsQuery = async (
  tenantId: string,
  queryClient: QueryClient
) => {
  const serviceData = await queryClient.fetchQuery({
    queryKey: serviceExtraRequirement.all,
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler({
        'x-tenant-id': tenantId
      });

      const res = await requestHandler.handle(getAllServiceExtraRequirements());

      return res;
    }
  });

  return serviceData;
};

export const fetchDataForServicePage = async (
  tenantId: string,
  serviceId: Service['id']
) => {
  const queryClient = new QueryClient();

  const [singleServiceData, allServiceData, allServiceExtraRequirements] =
    await Promise.all([
      fetchServiceQuery(tenantId, queryClient, serviceId),
      fetchAllServicesQuery(tenantId, queryClient),
      fetchAllServiceExtraRequirementsQuery(tenantId, queryClient)
    ]);

  return {
    dehydratedState: dehydrate(queryClient),
    singleServiceData,
    allServiceData,
    allServiceExtraRequirements
  };
};
