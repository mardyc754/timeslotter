import { useParams } from 'next/navigation';

export function useSubdomainRoute(path: string) {
  const { subdomain: subdomain } = useParams<{ subdomain: string }>();
  return { path: subdomain ? `/s/${subdomain}${path}` : path };
}

export function useSubdomainBase() {
  const { subdomain: subdomain } = useParams<{ subdomain: string }>();
  return { basePath: subdomain ? `/s/${subdomain}` : '/' };
}
