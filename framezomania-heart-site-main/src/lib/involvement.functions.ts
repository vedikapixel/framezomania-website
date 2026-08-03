import { createServerFn } from "@tanstack/react-start";
import { involvementSchema, type InvolvementInput } from "@/lib/involvement-schema";

export const submitInvolvement = createServerFn({ method: "POST" })
  .inputValidator((data: InvolvementInput) => involvementSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("involvement_submissions").insert({
      kind: data.kind,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      organisation: data.organisation || null,
      message: data.message,
    });
    if (error) {
      console.error("[involvement] insert failed", error.message);
      throw new Error("Could not save your response. Please try again.");
    }
    return { ok: true as const };
  });
