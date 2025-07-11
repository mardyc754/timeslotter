import { Spinner } from '@/components/molecules/status-indicators/Spinner';

type QueryLoaderProps = {
  isSuccess: boolean;
  children: () => React.ReactNode;
};

// TODO: maybe the content of this file can be moved to app/loading.tsx?
export const PageLoader = ({ isSuccess, children }: QueryLoaderProps) => {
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
