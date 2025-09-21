import { z } from "zod";

// ...existing code...
const schema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  address: z.string(),
  phone: z.string(),
  school: z.string(),
  gpa: z.number(), // <-- Make sure this matches FormData
  talent: z.string().optional(),
  reason: z.string(),
  faculty: z.string(),
  university: z.string(),
});
// ...existing code...