import { type FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';
import { getPayload } from 'payload';
import config from '../payload.config';

export async function createContext({ req }: FetchCreateContextFnOptions) {
  const db = await getPayload({ config });

  let user: any = null;
  try {
    // Convert Fetch Headers to a plain object for Payload auth
    const headers = Object.fromEntries(req.headers);
    const session: any = await (db as any).auth({ headers });
    user = session?.user ?? null;
  } catch {}

  return { db, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;