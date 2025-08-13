type LargeTypographyProps = {
  children: React.ReactNode;
  className?: string;
  color?: string;
};

export const LargeTypography = ({
  children,
  color = 'ring-3',
  className = ''
}: LargeTypographyProps) => {
  return <p className={`text-${color} text-xl ${className}`}>{children}</p>;
};
