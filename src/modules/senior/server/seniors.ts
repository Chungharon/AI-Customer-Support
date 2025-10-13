 import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { headers as getHeaders } from "next/headers";

export const seniorsRouter = createTRPCRouter({
  list: baseProcedure.query(async ({ ctx }) => {
    const headers = await getHeaders();
    const session: any = await (ctx.db as any).auth({ headers });
    const userId = (session as any)?.user?.id ?? (session as any)?.id;
    if (!userId) throw new TRPCError({ code: "UNAUTHORIZED" });

    const seniors = await (ctx.db as any).find({
      collection: "seniors",
      where: {
        carer: { equals: userId },
      },
    });

    const docs: any[] = (seniors && (seniors as any).docs)
      ? (seniors as any).docs
      : Array.isArray(seniors)
      ? seniors
      : [];

    return { docs };
  }),

  byId: baseProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const senior = await (ctx.db as any).findByID({
        collection: "seniors",
        id: input.id,
      });

      if (!senior) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Senior not found" });
      }

      return senior;
    }),

  create: baseProcedure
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
      const headers = await getHeaders();
      const session: any = await (ctx.db as any).auth({ headers });
      const userId = (session as any)?.user?.id ?? (session as any)?.id;
      if (!userId) throw new TRPCError({ code: "UNAUTHORIZED" });

      const senior = await (ctx.db as any).create({
        collection: "seniors",
        data: {
          ...input,
          carer: userId,
        },
      });

      return senior;
    }),

  update: baseProcedure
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

      const updated = await (ctx.db as any).update({
        collection: "seniors",
        id,
        data,
      });

      return updated;
    }),

  delete: baseProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await (ctx.db as any).delete({
        collection: "seniors",
        id: input.id,
      });

      return { success: true };
    }),
});
