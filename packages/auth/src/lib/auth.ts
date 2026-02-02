import {passkey} from '@better-auth/passkey';
import {__prisma} from '@lambda-studio/db';
import {betterAuth} from 'better-auth';
import {prismaAdapter} from 'better-auth/adapters/prisma';
import {nextCookies, toNextJsHandler} from 'better-auth/next-js';
import {magicLink, username} from 'better-auth/plugins';

/**
 * The functional, permanent instance of [better-auth](https://better-auth.com/) that is used to authenticate users.
 * This instance is used to authenticate users and is used in the server side of the application.
 *
 * This refers to the server side of the application, due to the use of the database connection,
 * consuming the `__prisma` singleton instance from the `@lambda-studio/db` module.
 *
 * DO NOT import this module on the client side of the application.
 *
 * See below an example of how to use this instance:
 *
 * ```tsx
 * import { auth } from '@lambda-studio/auth/server';
 *
 * const user = await auth.api.getUser(request);
 * ```
 *
 * To use this instance on the client side of the application, use the `authClient`.
 */
export const auth: ReturnType<typeof betterAuth> = betterAuth({
  database: prismaAdapter(__prisma, {provider: 'postgresql', usePlural: true}),
  advanced: {
    cookiePrefix: 'lambda_studio',
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  plugins: [
    magicLink({
      async sendMagicLink(data) {
        // Send an email to the user with a magic link
      },
    }),
    username(),
    passkey(),
    nextCookies(),
  ],
});

export {toNextJsHandler};
