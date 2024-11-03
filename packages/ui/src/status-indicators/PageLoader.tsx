import { Spinner } from "../status-indicators";

type QueryLoaderProps = {
  isSuccess: boolean;
  children: () => React.ReactNode;
};

// TODO: maybe the content of this file can be moved to app/loading.tsx?
const PageLoader = ({ isSuccess, children }: QueryLoaderProps) => {
  return isSuccess ? (
    children()
  ) : (
    <Spinner
      size="medium"
      caption="Loading..."
      className="h-[100vh] justify-center"
    />
  );
};

export default PageLoader;
