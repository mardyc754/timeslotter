import { QueryClient, dehydrate } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { service } from '@/constants/queryKeys';

import { getAllServices, getServiceById } from '@/api/services';

import { Service } from '@/schemas/api/services';

export const prefetchServiceQuery = async (
  tenantId: string,
  queryClient: QueryClient,
  serviceId: Service['id']
) => {
  const ServiceData = await queryClient.prefetchQuery({
    queryKey: service.find(serviceId),
    queryFn: async () => {
      const res = await getServiceById(tenantId, serviceId, {
        Cookie: (await headers()).get('cookie')
      });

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
      const res = await getServiceById(tenantId, serviceId, {
        Cookie: (await headers()).get('cookie')
      });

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
      const res = await getAllServices(tenantId, undefined, {
        Cookie: (await headers()).get('cookie')
      });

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

  const [singleServiceData, allServiceData] = await Promise.all([
    fetchServiceQuery(tenantId, queryClient, serviceId),
    fetchAllServicesQuery(tenantId, queryClient)
  ]);
  return {
    dehydratedState: dehydrate(queryClient),
    singleServiceData,
    allServiceData
  };
};
