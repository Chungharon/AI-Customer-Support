import { type FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';

export async function createContext(opts: FetchCreateContextFnOptions) {
  return {
    req: opts.req,
    // Add any other context data you need (user session, database, etc.)
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;