import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const sendContact = createServerFn({ method: 'POST' })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { notifyOwner } = await import('@lovable.dev/email-js');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('contact_submissions').insert({ id, name: data.name, email: data.email, subject: data.subject, message: data.message });
    if (error) return { ok: false, message: 'Your message could not be saved. Please try again.' };
    if (!data.trap) await notifyOwner({ subject: 'New Sanjit portfolio enquiry', text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `portfolio-contact-${id}` });
    return { ok: true, message: 'Your message has been received. Thank you for reaching out!' };
  });
