import { createTRPCRouter } from '../init';
import { authRouter } from '@/modules/auth/server/auth';
import { dashboardRouter } from '../../modules/dashboard/server/dashboard';
import { seniorsRouter } from '@/modules/senior/server/seniors';
export const appRouter = createTRPCRouter({
  auth: authRouter,
  dashboard: dashboardRouter,
  senior: seniorsRouter,
})
// export type definition of API
export type AppRouter = typeof appRouter;