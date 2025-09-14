'use client';

import type { ThemePalette } from '@timeslotter/validation-schemas/api/company';
import { useRouter } from 'next/navigation';

import { useCreateCompany } from '@/hooks/company/mutations';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

import { ThemePaletteRadioGroup } from '../form-fields/ThemePaletteRadioGroup';
import { FormCard } from '../layout/FormCard';

type CreateCompanyDataFormProps = {
  themePalettes: ThemePalette[];
};
export const CreateCompanyDataForm = ({
  themePalettes
}: CreateCompanyDataFormProps) => {
  const router = useRouter();

  const { methods, errors, onSubmit } = useCreateCompany({
    onSuccess: () => {
      router.push('/admin');
    }
  });

  return (
    <FormCard
      formId="createCompanyDataForm"
      methods={methods}
      onSubmit={onSubmit}
    >
      <div>
        <div className="pb-8">
          <Heading2>Company General Data</Heading2>
        </div>
        <div>
          <Textfield
            label="Company Name"
            name="name"
            placeholder="Company Name"
            onChange={(value) => {
              methods.setValue(
                'subdomain',
                value
                  .toLowerCase()
                  .replace(/\s+/g, '-')
                  .replace(/[^a-z0-9-]/g, '')
              );
            }}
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
        </div>
      </div>
      <div>
        <div className="pb-8">
          <Heading2>Theme settings</Heading2>
        </div>
        <ThemePaletteRadioGroup
          themePalettes={themePalettes}
          name="themePaletteId"
          label="Selected theme"
        />

        {/* Here will be input for uploading logo */}
      </div>
      <div>
        <div className="py-8">
          <Heading2>Address settings</Heading2>
        </div>
        <div className="grid w-full grid-cols-2 grid-rows-4 gap-4 md:grid-rows-2">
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
        </div>
      </div>
      <div>
        <div className="py-8">
          <Heading2>Home page settings</Heading2>
        </div>
        <div className="max-w-xxl grid grid-rows-2 gap-4">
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
        </div>
      </div>
    </FormCard>
  );
};
