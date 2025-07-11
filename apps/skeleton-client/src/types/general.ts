export type PageProps<T = unknown, U = unknown> = {
  params: Promise<T>;
  searchParams: Promise<U>;
};
