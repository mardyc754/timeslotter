export const PageWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <div className="grid min-h-[100vh] grid-cols-5" {...props}>
      {children}
    </div>
  );
};
