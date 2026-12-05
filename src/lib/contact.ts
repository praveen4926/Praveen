import { z } from "zod";

// Shared by the contact form and the server function that stores the message.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name").max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .max(255, "Email is too long")
    .email("Please enter a valid email address"),
  subject: z.string().trim().min(1, "Please enter a subject").max(150, "Subject is too long"),
  message: z.string().trim().min(1, "Please enter a message").max(2000, "Message is too long"),
  // Honeypot: people never see this field, so a value means an automated sender.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
