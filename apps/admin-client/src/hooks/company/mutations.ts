import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type Company } from '@timeslotter/validation-schemas/api/company';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type CompanyChangeData,
  type CreateCompanyData,
  companyChangeDataResolver,
  createCompanyResolver
} from '@timeslotter/validation-schemas/forms/company';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeCompanyData, createCompany } from '@/api/company';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { type ResponseError } from '@/api/errors/ResponseError';

type UseChangeCompanyDataProps = {
  initialCompanyData: Company;
};

export const useChangeCompanyData = ({
  initialCompanyData
}: UseChangeCompanyDataProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<CompanyChangeData>({
    defaultValues: {
      companyAddress: initialCompanyData.companyAddress ?? {
        street: '',
        city: '',
        houseNumber: '',
        postCode: ''
      },
      subdomain: initialCompanyData.subdomain,
      name: initialCompanyData.name,
      phone: initialCompanyData.phone,
      email: initialCompanyData.email,
      homepageMainTitle: initialCompanyData.homepageMainTitle,
      homepageSubTitle: initialCompanyData.homepageSubTitle
    },
    resolver: companyChangeDataResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    Company,
    ResponseError<BackendBasicErrorData>,
    CompanyChangeData
  >({
    mutationFn: (data: CompanyChangeData) =>
      clientRequestHandler().handle(
        changeCompanyData(initialCompanyData.id, data)
      ),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });

          // router.refresh();
        })(),
        {
          loading: 'Changing company data...',
          success: 'Company data changed successfully',
          error: 'Failed to change company data'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();
    mutation.mutate(formData);
  });

  return {
    methods,
    errors,
    onSubmit
  };
};

type UseCreateCompanyDataProps = {
  onSuccess?: () => void;
};

export const useCreateCompany = ({ onSuccess }: UseCreateCompanyDataProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<CreateCompanyData>({
    resolver: createCompanyResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    Company,
    ResponseError<BackendBasicErrorData>,
    CreateCompanyData
  >({
    mutationFn: (data: CreateCompanyData) =>
      clientRequestHandler().handle(createCompany(data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });

          onSuccess?.();

          // router.refresh();
        })(),
        {
          loading: 'Creating company data...',
          success: 'Company data created successfully',
          error: 'Failed to create company data'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();
    mutation.mutate(formData);
  });

  return {
    methods,
    errors,
    onSubmit
  };
};
