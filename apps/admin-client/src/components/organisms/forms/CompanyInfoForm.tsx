'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeCompanyData } from '@/api/company';
import type { ResponseError } from '@/api/errors/ResponseError';

import type { Company } from '@/schemas/api/company';
import type { BackendBasicErrorData } from '@/schemas/common';
import {
  CompanyChangeData,
  companyChangeDataResolver
} from '@/schemas/forms/company';

import { Button } from '@/components/atoms/buttons';
import { Heading2 } from '@/components/atoms/typography/headings';
import { PhoneNumberInput } from '@/components/molecules/form-fields';
import { Textfield } from '@/components/molecules/form-fields';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

type ChangeCompanyDataFormProps = {
  companyData: Company;
};

export const CompanyInfoForm = ({
  companyData
}: ChangeCompanyDataFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<CompanyChangeData>({
    defaultValues: {
      name: companyData.name,
      phone: companyData.phone,
      email: companyData.email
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
      changeCompanyData(companyData.id, data),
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

  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col"
        onSubmit={handleSubmit((data, e) => {
          e?.preventDefault();
          mutation.mutate(data);
        })}
      >
        <Card className="items-start space-y-1 px-4">
          <CardHeader>
            <Heading2>Company general data</Heading2>
          </CardHeader>
          <CardContent className="grid max-w-sm grid-rows-3">
            <Textfield
              label="Company Name"
              name="name"
              placeholder="Company Name"
              errorLabel={errors.name?.message}
            />
            <PhoneNumberInput
              label="Phone Number"
              name="phone"
              placeholder="Phone Number"
              errorLabel={errors.phone?.message}
            />
            <Textfield
              label="Email"
              name="email"
              placeholder="Email"
              type="email"
              errorLabel={errors.email?.message}
            />
            {/* Here will be input for uploading logo */}
          </CardContent>
        </Card>
        <div className="flex justify-end py-4">
          <Button className="w-28" type="submit">
            Save
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
