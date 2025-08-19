type SummaryTypographyProps = {
  label: string;
  value: string;
  size?: 'medium' | 'large';
  className?: string;
};

export const SummaryTypography = ({
  label,
  value,
  size = 'medium'
}: SummaryTypographyProps) => {
  const sizeMap = new Map([
    ['medium', { textClasses: 'text-xl', wrapperClasses: 'mt-2 py-2' }],
    ['large', { textClasses: 'text-3xl', wrapperClasses: 'py-6' }]
  ]);

  const sizeClass = sizeMap.get(size);

  return (
    <div className={`border-t-4 ${sizeClass?.wrapperClasses}`}>
      <p className={`flex justify-between text-2xl ${sizeClass?.textClasses}`}>
        {label}
        <span className={`text-accent-foreground font-semibold`}>{value}</span>
      </p>
    </div>
  );
};
