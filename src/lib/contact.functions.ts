import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";
import { saveContactMessage } from "./contact.server";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: false };
    const ok = await saveContactMessage({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });
    return { ok };
  });
