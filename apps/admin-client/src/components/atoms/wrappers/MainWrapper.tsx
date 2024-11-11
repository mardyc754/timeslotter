export const MainWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <main className="col-span-4 bg-background px-16 py-8" {...props}>
      {children}
    </main>
  );
};
