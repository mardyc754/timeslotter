import { QueryClient, dehydrate } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { service } from '@/constants/queryKeys';

import { getAllServices, getServiceById } from '@/api/services';

import { Service } from '@/schemas/api/services';

export const prefetchServiceQuery = async (
  queryClient: QueryClient,
  serviceId: Service['id']
) => {
  const ServiceData = await queryClient.prefetchQuery({
    queryKey: service.find(serviceId),
    queryFn: async () => {
      const res = await getServiceById(serviceId, {
        Cookie: (await headers()).get('cookie')
      });

      return res;
    }
  });
  return ServiceData;
};

export const fetchServiceQuery = async (
  queryClient: QueryClient,
  serviceId: Service['id']
) => {
  const serviceData = await queryClient.fetchQuery({
    queryKey: service.find(serviceId),
    queryFn: async () => {
      const res = await getServiceById(serviceId, {
        Cookie: (await headers()).get('cookie')
      });

      return res;
    }
  });

  return serviceData;
};

export const fetchServiceData = async (serviceId: Service['id']) => {
  const queryClient = new QueryClient();

  const ServiceData = await fetchServiceQuery(queryClient, serviceId);

  return {
    dehydratedState: dehydrate(queryClient),
    ServiceData
  };
};

export const prefetchServiceData = async (serviceId: Service['id']) => {
  const queryClient = new QueryClient();

  const serviceData = await prefetchServiceQuery(queryClient, serviceId);

  return {
    dehydratedState: dehydrate(queryClient),
    serviceData
  };
};

export const fetchAllServicesQuery = async (queryClient: QueryClient) => {
  const ServiceData = await queryClient.fetchQuery({
    queryKey: service.all,
    queryFn: async () => {
      const res = await getAllServices(undefined, {
        Cookie: (await headers()).get('cookie')
      });

      return res;
    }
  });

  return ServiceData;
};

export const fetchAllServiceData = async () => {
  const queryClient = new QueryClient();

  const serviceData = await fetchAllServicesQuery(queryClient);

  return {
    dehydratedState: dehydrate(queryClient),
    serviceData
  };
};

export const fetchDataForServicePage = async (serviceId: Service['id']) => {
  const queryClient = new QueryClient();

  const [singleServiceData, allServiceData] = await Promise.all([
    fetchServiceQuery(queryClient, serviceId),
    fetchAllServicesQuery(queryClient)
  ]);
  return {
    dehydratedState: dehydrate(queryClient),
    singleServiceData,
    allServiceData
  };
};
