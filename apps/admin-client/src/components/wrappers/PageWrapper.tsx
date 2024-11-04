export const PageWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <div className="grid grid-cols-4 min-h-[100vh]" {...props}>
      {children}
    </div>
  );
};
