type MediumTypographyProps = {
  children: string;
  className?: string;
};

export const MediumTypography = ({
  children,
  className = ''
}: MediumTypographyProps) => {
  return <p className={`text-base ${className} text-ring`}>{children}</p>;
};
