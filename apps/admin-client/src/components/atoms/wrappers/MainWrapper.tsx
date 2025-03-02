export const MainWrapper = ({
  children,
  ...props
}: React.PropsWithChildren) => {
  return (
    <div
      className="flex w-full flex-col space-y-4 px-4 py-8 md:px-16"
      {...props}
    >
      {children}
    </div>
  );
};
