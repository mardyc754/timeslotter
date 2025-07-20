type SmallTypographyProps = {
  children: string;
};

export const SmallTypography = ({ children }: SmallTypographyProps) => {
  return <p className="text-xs text-ring">{children}</p>;
};
