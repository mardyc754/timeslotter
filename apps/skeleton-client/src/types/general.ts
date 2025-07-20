export type PageProps<T = unknown, U = unknown> = {
  params: Promise<T>;
  searchParams: Promise<U>;
};

export type PagePropsWithSubdomain<T = unknown, U = unknown> = PageProps<
  T & { subdomain: string },
  U
>;
