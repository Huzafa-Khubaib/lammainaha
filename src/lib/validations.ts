import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().min(7).max(30),
  website: z.string().max(200).optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((v) => v === true, { message: "Consent is required" }),
  locale: z.enum(["ar", "en"]).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
