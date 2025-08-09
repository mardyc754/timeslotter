type SmallTypographyProps = {
  children: string;
};

export const SmallTypography = ({ children }: SmallTypographyProps) => {
  return <p className="text-xs">{children}</p>;
};
