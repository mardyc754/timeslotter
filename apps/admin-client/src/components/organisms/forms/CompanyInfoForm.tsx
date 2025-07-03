'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeCompanyData } from '@/api/company';
import type { ResponseError } from '@/api/errors/ResponseError';

import type { FullCompany } from '@/schemas/api/company';
import type { BackendBasicErrorData } from '@/schemas/common';
import {
  CompanyChangeData,
  companyChangeDataResolver
} from '@/schemas/forms/company';

import { Button } from '@/components/atoms/buttons';
import { PhoneNumberInput } from '@/components/molecules/form-fields';
import { Textfield } from '@/components/molecules/form-fields';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ChangeCompanyDataFormProps = {
  companyData: FullCompany;
};

export const CompanyInfoForm = ({
  companyData
}: ChangeCompanyDataFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<CompanyChangeData>({
    defaultValues: {
      name: companyData.name,
      phone: companyData.phone,
      email: companyData.email,
      homepageMainTitle: companyData.homepageMainTitle,
      homepageSubTitle: companyData.homepageSubTitle
    },
    resolver: companyChangeDataResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    FullCompany,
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
            <CardTitle>Company general data</CardTitle>
          </CardHeader>
          <CardContent className="max-w-xxl grid grid-rows-3">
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
          </CardContent>
          <CardHeader>
            <CardTitle>Home page settings</CardTitle>
          </CardHeader>
          <CardContent className="max-w-xxl grid grid-rows-2">
            {/* Here will be input for uploading logo */}
            <Textfield
              label="Homepage main title"
              name="homepageMainTitle"
              placeholder="Homepage main title"
              errorLabel={errors.homepageMainTitle?.message}
            />
            <Textfield
              label="Homepage sub title"
              name="homepageSubTitle"
              placeholder="Homepage sub title"
              errorLabel={errors.homepageSubTitle?.message}
            />
          </CardContent>

          {/* Here will be input for uploading logo */}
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
