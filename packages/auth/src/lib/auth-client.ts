// @vite-environment jsdom
'use client';
import {usernameClient} from 'better-auth/client/plugins';
import {createAuthClient} from 'better-auth/react';

/**
 * The client side instance of [better-auth](https://better-auth.com/) that is used to authenticate users.
 * This instance is used to authenticate users and is used in the client side of the application.
 * See below an example of how to use this instance:
 *
 * ```tsx
 * import { authClient } from '@lambda-studio/auth';
 *
 * const { data: session } = await authClient.useSession();
 * ```
 */
export const authClient: ReturnType<typeof createAuthClient> = createAuthClient({
  plugins: [usernameClient()],
});
