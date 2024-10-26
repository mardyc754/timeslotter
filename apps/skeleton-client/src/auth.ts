import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: {
    // eslint-disable-next-line @typescript-eslint/require-await
    // async signIn({ account, profile }) {
    //   if (account?.provider === 'google') {
    //     // You can handle sign-in logic here.
    //     return profile?.email_verified && profile.email?.endsWith('@gmail.com');
    //   }
    //   return false;
    // },
    jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    }
  }
});
