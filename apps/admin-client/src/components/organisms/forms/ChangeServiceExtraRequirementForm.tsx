'use client';

import { ServiceExtraRequirement } from '@timeslotter/validation-schemas/api/services';
import { useRouter } from 'next/navigation';
import { FormProvider } from 'react-hook-form';

import { useChangeServiceExtraRequirementData } from '@/hooks/service-extra-requirements/mutations';

import { Button } from '@/components/atoms/buttons/Button';
import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { Textfield } from '@/components/molecules/form-fields/Textfield';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

type ChangeServiceDataExtraRequirementFormProps = {
  data: ServiceExtraRequirement;
};

export const ChangeServiceExtraRequirementForm = ({
  data
}: ChangeServiceDataExtraRequirementFormProps) => {
  const router = useRouter();

  const { methods, errors, onSubmit } = useChangeServiceExtraRequirementData({
    data,
    onSuccess: () => {
      router.push('/admin/service-extra-requirements');
    }
  });

  return (
    <FormProvider {...methods}>
      <form className="flex flex-col" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 space-y-4">
          <Card className="grid-rows-7 items-start space-y-1 px-4">
            <CardHeader>
              <Heading2>General data</Heading2>
            </CardHeader>
            <CardContent className="max-w-xl">
              <Textfield
                label="Name"
                name="name"
                placeholder="Service extra requirement name"
                errorLabel={errors.name?.message}
              />
              <Textfield
                label="Description"
                name="description"
                placeholder="Service extra requirement description"
                errorLabel={errors.description?.message}
              />
              <Textfield
                label="Price for requirement"
                name="price"
                placeholder="Price for requirement"
                errorLabel={errors.price?.message}
              />
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-end py-4">
          <Button className="w-28" type="submit">
            Change
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
