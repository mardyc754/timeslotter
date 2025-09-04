import { LabeledTypography } from '@/components/atoms/typography/labeled-text/LabeledTypography';

type LabeledTypographyListProps = {
  data: Map<string, React.ReactNode>;
  name: string;
  labelClasses?: string;
  valueClasses?: string;
  contentDistribution?: 'horizontal' | 'vertical' | 'stretch';
};

export const LabeledTypographyList = ({
  data,
  name,
  labelClasses = 'text-xs',
  valueClasses = 'text-base',
  contentDistribution = 'vertical'
}: LabeledTypographyListProps) => {
  return (
    <>
      {Array.from(data).map(([key, value]) => (
        <LabeledTypography
          label={key}
          value={value}
          contentDistribution={contentDistribution}
          labelClasses={labelClasses}
          valueClasses={valueClasses}
          key={`${name}-${key}`}
        />
      ))}
    </>
  );
};
