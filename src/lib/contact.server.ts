import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

type NewMessage = { name: string; email: string; subject: string; message: string };

export async function saveContactMessage(row: NewMessage): Promise<boolean> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    console.error("Contact form: backend is not configured");
    return false;
  }
  const client = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send only apikey, not the default bearer.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const { error } = await client.from("contact_messages").insert(row);
  if (error) {
    console.error("Contact form: could not store message", error.message);
    return false;
  }
  return true;
}
