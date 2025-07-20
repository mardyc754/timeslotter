type Heading3Props = {
  children: string;
};

export const Heading3 = ({ children }: Heading3Props) => {
  return <h3 className="font-emphasize text-3xl text-ring">{children}</h3>;
};
