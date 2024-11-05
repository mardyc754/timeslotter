type SmallTypographyProps = {
  children: string;
};

const SmallTypography = ({ children }: SmallTypographyProps) => {
  return <p className="text-xs text-ring">{children}</p>;
};

export default SmallTypography;
