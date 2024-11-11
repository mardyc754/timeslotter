export const MainWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <main className="flex w-full flex-col space-y-4 px-16 py-8" {...props}>
      {children}
    </main>
  );
};
