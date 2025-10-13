import { z } from "zod";

export const registerSchema = z.object({
    email: z.email(),
    password: z.string(),
    username: z
        .string()
        .min(3, "Username must be at least 3 characters long")
        .max(20, "Username must be at most 20 characters long")
        .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores")
        .refine(
            (val) => !val.includes('--'),
            "Username cannot contain consecutive hyphens"
        )
        .transform((val) => val.toLowerCase()),
    name: z.string().min(1, "Name must be at least 2 characters long"),
})