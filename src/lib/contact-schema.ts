import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100, 'Use 100 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  subject: z.string().trim().min(1, 'Please enter a subject.').max(200, 'Use 200 characters or fewer.'),
  message: z.string().trim().min(1, 'Please write a message.').max(5000, 'Use 5,000 characters or fewer.'),
  trap: z.string().max(200).default(''),
});
export type ContactInput = z.infer<typeof contactSchema>;
