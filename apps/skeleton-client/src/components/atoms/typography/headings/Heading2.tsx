type Heading2Props = {
  children: string;
  className?: string;
  textSize?: string;
  color?: string;
};

export const Heading2 = ({
  children,
  className = '',
  textSize = 'text-4xl'
}: Heading2Props) => {
  return (
    <h2 className={`font-semibold ${textSize} ${className}`}>{children}</h2>
  );
};
