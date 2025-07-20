import { notFound, redirect } from 'next/navigation';

const SkeletonHome = () => {
  if (!process.env.SSR_ADMIN_FRONTEND_BASE_URL) {
    return notFound();
  }

  return redirect(process.env.SSR_ADMIN_FRONTEND_BASE_URL);
};

export default SkeletonHome;
