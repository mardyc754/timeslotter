export const MainWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <main className="bg-background col-span-3 px-16 py-8" {...props}>
      {children}
    </main>
  );
};
