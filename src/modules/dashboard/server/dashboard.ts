import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

export const dashboardRouter = createTRPCRouter({
  // Get all seniors for the logged-in caregiver
  getSeniors: baseProcedure.query(async ({ ctx }) => {
    // Get current user from session
    const user = ctx.user;
    
    if (!user) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "You must be logged in to view seniors",
      });
    }

    const seniors = await (ctx.db as any).find({
      collection: "seniors",
      where: {
        carer: {
          equals: user.id,
        },
      },
    });

    // Normalize to array of docs regardless of db adapter shape
    const seniorDocs: any[] = (seniors && (seniors as any).docs) ? (seniors as any).docs : (Array.isArray(seniors) ? seniors : []);

    // Enrich with last call information for UI (Last Contact, Duration)
    const enriched = await Promise.all(
      seniorDocs.map(async (s) => {
        try {
          const lastCall = await (ctx.db as any).find({
            collection: "call-history",
            where: { senior: { equals: s.id } },
            sort: "-callDate",
            limit: 1,
          });
          const lastCallDoc = (lastCall as any)?.docs?.[0];
          return {
            id: s.id,
            name: s.name,
            age: s.age,
            location: s.location,
            wellnessScore: s.wellnessScore,
            lastContact: lastCallDoc?.callDate ?? null,
            lastDuration: lastCallDoc?.duration ?? null,
          };
        } catch {
          return {
            id: s.id,
            name: s.name,
            age: s.age,
            location: s.location,
            wellnessScore: s.wellnessScore,
            lastContact: null,
            lastDuration: null,
          };
        }
      })
    );

    return { docs: enriched };
  }),

  // Get a specific senior with all their data
  getSeniorById: baseProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const senior = await (ctx.db as any).findByID({
        collection: "seniors",
        id: input.id,
      });

      if (!senior) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Senior not found",
        });
      }

      // Get alerts for this senior
      const alerts = await (ctx.db as any).find({
        collection: "alerts",
        where: {
          senior: { equals: input.id },
          resolved: { equals: false },
        },
        sort: "-createdAt",
      });

      // Get call history
      const callHistory = await (ctx.db as any).find({
        collection: "call-history",
        where: {
          senior: { equals: input.id },
        },
        sort: "-callDate",
        limit: 10,
      });

      // Get latest metrics
      const metrics = await (ctx.db as any).find({
        collection: "metrics",
        where: {
          senior: { equals: input.id },
        },
        sort: "-weekStartDate",
        limit: 1,
      });

      // Get latest insights
      const insights = await (ctx.db as any).find({
        collection: "insights",
        where: {
          senior: { equals: input.id },
        },
        sort: "-weekStartDate",
        limit: 1,
      });

      return {
        senior,
        alerts: alerts.docs,
        callHistory: callHistory.docs,
        metrics: metrics.docs[0] || null,
        insights: insights.docs[0] || null,
      };
    }),

  // Create a new senior
  createSenior: baseProcedure
    .input(
      z.object({
        name: z.string(),
        age: z.number().optional(),
        location: z.string().optional(),
        languages: z.string().optional(),
        livingStatus: z.string().optional(),
        wellnessScore: z.number().min(0).max(10).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const user = ctx.user;

      if (!user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "You must be logged in",
        });
      }

      const senior = await (ctx.db as any).create({
        collection: "seniors",
        data: {
          ...input,
          carer: user.id,
        },
      });

      return senior;
    }),

  // Update a senior
  updateSenior: baseProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        age: z.number().optional(),
        location: z.string().optional(),
        languages: z.string().optional(),
        livingStatus: z.string().optional(),
        wellnessScore: z.number().min(0).max(10).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;

      const senior = await (ctx.db as any).update({
        collection: "seniors",
        id,
        data,
      });

      return senior;
    }),

  // Delete a senior
  deleteSenior: baseProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await (ctx.db as any).delete({
        collection: "seniors",
        id: input.id,
      });

      return { success: true };
    }),

  // Mark alert as resolved
  resolveAlert: baseProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const alert = await (ctx.db as any).update({
        collection: "alerts",
        id: input.id,
        data: {
          resolved: true,
        },
      });

      return alert;
    }),

  // Toggle action completion in insights
  toggleAction: baseProcedure
    .input(
      z.object({
        insightId: z.string(),
        actionIndex: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const insight = await (ctx.db as any).findByID({
        collection: "insights",
        id: input.insightId,
      });

      if (!insight || !insight.keyActions) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Insight not found",
        });
      }

      const updatedActions = [...insight.keyActions];
      updatedActions[input.actionIndex].completed = !updatedActions[input.actionIndex].completed;

      const updated = await (ctx.db as any).update({
        collection: "insights",
        id: input.insightId,
        data: {
          keyActions: updatedActions,
        },
      });

      return updated;
    }),
});