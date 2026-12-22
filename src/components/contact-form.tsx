import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import { sendContact } from '@/lib/contact.functions';
import { contactSchema } from '@/lib/contact-schema';
export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(sendContact);
  const mutation = useMutation({ mutationFn: send });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) { setErrors(Object.fromEntries(result.error.issues.map(issue => [String(issue.path[0]), issue.message]))); return; }
    setErrors({});
    mutation.mutate({ data: result.data }, { onSuccess: result => { if (result.ok) form.reset(); } });
  }
  return <form className="contact-form glass-card" onSubmit={submit} noValidate>
    <div className="form-row">{(['name', 'email'] as const).map(name => <label key={name} htmlFor={`contact-${name}`}>{name === 'name' ? 'Your name' : 'Email address'}<input id={`contact-${name}`} aria-label={name === 'name' ? 'Your name' : 'Email address'} name={name} type={name === 'email' ? 'email' : 'text'} autoComplete={name} placeholder={name === 'name' ? 'What should I call you?' : 'you@example.com'} maxLength={name === 'name' ? 100 : 255} required aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined}/>{errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>}</label>)}</div>
    <label htmlFor="contact-subject">Subject<input id="contact-subject" aria-label="Subject" name="subject" placeholder="What’s on your mind?" maxLength={200} required aria-invalid={!!errors['subject']} aria-describedby={errors['subject'] ? 'subject-error' : undefined}/>{errors['subject'] && <span className="field-error" id="subject-error">{errors['subject']}</span>}</label>
    <label htmlFor="contact-message">Your message<textarea id="contact-message" aria-label="Your message" name="message" placeholder="Tell me a little about your idea…" rows={5} maxLength={5000} required aria-invalid={!!errors['message']} aria-describedby={errors['message'] ? 'message-error' : undefined}/>{errors['message'] && <span className="field-error" id="message-error">{errors['message']}</span>}</label>
    <div className="honeypot" aria-hidden="true"><label>Leave empty<input name="trap" tabIndex={-1} autoComplete="off" maxLength={200}/></label></div>
    <button className="button button-primary" type="submit" disabled={mutation.isPending}>{mutation.isPending ? <><LoaderCircle className="spin" size={17}/> Sending…</> : <>Send Message <ArrowUpRight size={17}/></>}</button>
    {mutation.isSuccess && <p role={mutation.data.ok ? 'status' : 'alert'} className={mutation.data.ok ? 'form-success' : 'field-error'}>{mutation.data.message}</p>}
    {mutation.isError && <p role="alert" className="field-error">Your message couldn’t be sent. Please try again in a moment.</p>}
    <p className="form-note">Your details stay private and are only used to respond to your message.</p>
  </form>;
}
