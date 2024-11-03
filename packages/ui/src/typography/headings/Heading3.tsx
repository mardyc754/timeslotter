type Heading3Props = {
  children: string;
};

const Heading3 = ({ children }: Heading3Props) => {
  return <h3 className="font-emphasize text-3xl text-ring">{children}</h3>;
};

export default Heading3;
