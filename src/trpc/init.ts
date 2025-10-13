import { initTRPC } from '@trpc/server';
import config  from '../payload.config';
import { getPayload } from 'payload';
import { cache } from 'react';
import { headers as getHeaders } from 'next/headers';

type TRPCContext = {
  db: any;
  user: any;
};

export const createTRPCContext = cache(async () => {
  // Build the base TRPC context with Payload and authenticated user
  const payload = await getPayload({ config });
  const headers = await getHeaders();
  let user: any = null;
  try {
    const session: any = await (payload as any).auth({ headers });
    user = session?.user ?? null;
  } catch {}

  return { db: payload, user } satisfies TRPCContext;
});
// Avoid exporting the entire t-object
// since it's not very descriptive.
// For instance, the use of a t variable
// is common in i18n libraries.
const t = initTRPC.context<TRPCContext>().create({
  /**
   * @see https://trpc.io/docs/server/data-transformers
   */
  // transformer: superjson,
});
// Base router and procedure helpers
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure.use(async ({ next }) => {
  const payload = await getPayload({ config });
  const headers = await getHeaders();
  let user: any = null;
  try {
    const session: any = await (payload as any).auth({ headers });
    user = session?.user ?? null;
  } catch {}

  return next({ ctx: { db: payload, user } });
})