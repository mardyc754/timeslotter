// import type { GetServerSidePropsContext } from 'next';
import { headers } from 'next/headers';

// TODO: remove context from parameters when migration to app router will be done
export const getIsSsrMobile = async () => {
  const userAgent = (await headers()).get('user-agent');
  const isMobile = userAgent
    ? // userAgent.match(
      //   /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
      // )
      Boolean(
        /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.exec(
          userAgent
        )
      )
    : false;

  return isMobile;
};
