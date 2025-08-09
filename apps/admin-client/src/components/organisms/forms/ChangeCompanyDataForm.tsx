'use client';

import type { Company } from '@timeslotter/validation-schemas/api/company';
import { FormProvider } from 'react-hook-form';

import { useChangeCompanyData } from '@/hooks/company/mutations';

import { Button } from '@/components/atoms/buttons/Button';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ChangeCompanyDataFormProps = {
  companyData: Company;
};

export const ChangeCompanyDataForm = ({
  companyData
}: ChangeCompanyDataFormProps) => {
  const { methods, errors, onSubmit } = useChangeCompanyData({
    initialCompanyData: companyData
  });

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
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
            <Textfield
              label="Subdomain name"
              name="subdomain"
              placeholder="Subdomain name"
              disabled
              // description="This will be used as a subdomain for your company. It must be unique and it can be set only once."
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
            <CardTitle>Address settings</CardTitle>
          </CardHeader>
          <CardContent className="max-w-xxl grid grid-cols-2 grid-rows-4 gap-4 md:grid-rows-2">
            <Textfield
              wrapperProps="md:col-span-1 col-span-2"
              label="Street"
              name="companyAddress.street"
              required
              className="w-full"
              errorLabel={errors.companyAddress?.street?.message}
            />
            <Textfield
              wrapperProps="md:col-span-1 col-span-2"
              label="House number"
              name="companyAddress.houseNumber"
              required
              className="w-full"
              errorLabel={errors.companyAddress?.houseNumber?.message}
            />

            <Textfield
              wrapperProps="md:col-span-1 col-span-2"
              label="Postcode"
              name="companyAddress.postCode"
              required
              className="w-full"
              errorLabel={errors.companyAddress?.postCode?.message}
            />
            <Textfield
              wrapperProps="md:col-span-1 col-span-2"
              label="City"
              name="companyAddress.city"
              required
              className="w-full"
              errorLabel={errors.companyAddress?.city?.message}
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
