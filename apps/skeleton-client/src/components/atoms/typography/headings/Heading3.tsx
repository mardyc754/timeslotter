type Heading3Props = {
  children: string;
};

export const Heading3 = ({ children }: Heading3Props) => {
  return <h3 className="text-3xl font-semibold">{children}</h3>;
};
