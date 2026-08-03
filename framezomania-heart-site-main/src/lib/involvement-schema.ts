import { z } from "zod";

export const INVOLVEMENT_KINDS = ["volunteer", "partner", "story"] as const;

export const involvementSchema = z.object({
  kind: z.enum(INVOLVEMENT_KINDS),
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  organisation: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more").max(2000),
});

export type InvolvementInput = z.infer<typeof involvementSchema>;
