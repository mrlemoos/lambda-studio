import {invariant} from '@lambda-studio/invariant';
import {PrismaPg} from '@prisma/adapter-pg';
import {PrismaClient, type ScriptStatus} from '../generated/prisma/client.js';

declare global {
  /**
   * The instance of Prisma Client that is used to interact with the database.
   * This is a global variable that is implemented as a singleton for the lifetime of the application.
   */
  var __prisma: PrismaClient;

  /** @ignore */
  var window: never;
}

/** The connection string for the database via the postgres protocol. */
const connectionString = process.env.DATABASE_URL!;

invariant(
  connectionString,
  `The environment variable DATABASE_URL could not be found.
  The application cannot connect to the database without it.
  Please ensure that the environment variable is set and try again.
  
  See the documentation for more information:
  https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/postgresql#7-instantiate-prisma-client
`
);

/** The local adapter for postgres to be accessed by the Prisma Client. */
const adapter = new PrismaPg({connectionString});

/** Singleton assignment for the PrismaClient instance. */
global.__prisma ??= new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
  errorFormat: 'pretty',
});

/**
 * The instance of Prisma Client that is used to interact with the database.
 *
 * @ignore FOR INTERNAL USE ONLY
 */
export const __prisma = global.__prisma;

export type {ScriptStatus};
