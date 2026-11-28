import { ArrowUpRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { API_URL } from '@/lib/utils';
import Reveal from '@/components/Reveal';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().regex(/^[^\s@]+@gmail\.com$/i, 'Email must end with @gmail.com'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.detail || payload?.error || 'Failed to send message');
      }
      toast.success("Message sent successfully! I'll get back to you soon.");
      reset();
    } catch (err: any) {
      toast.error(err?.message || 'Something went wrong. Please try again later.');
    }
  };

  return (
    <section className="pf-section pf-contact" id="contact" aria-labelledby="contact-title">
      <Reveal className="pf-contact-copy">
        <p className="pf-eyebrow">Let’s talk</p>
        <h2 className="pf-title" id="contact-title">Have an AI idea? Let’s build it.</h2>
        <p className="pf-intro">Open to AI engineering roles, agent projects and collaborations.</p>
        <ul className="pf-contact-details">
          <li><span>Email</span><a href="mailto:parvezahamed700@gmail.com">parvezahamed700@gmail.com</a></li>
          <li><span>Phone</span><a href="tel:+918248518232">+91 82485 18232</a></li>
          <li><span>Location</span><span>Salem, Tamil Nadu, India</span></li>
        </ul>
        <a
          className="pf-btn pf-btn-primary"
          href="https://wa.me/918248518232?text=Hi%20Parvez%2C%20I%20would%20like%20to%20talk%20about%20an%20AI%20project."
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat on WhatsApp <ArrowUpRight aria-hidden="true" />
        </a>
      </Reveal>

      <Reveal delay={0.1}>
        <form className="pf-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <p className="pf-eyebrow">Start a conversation</p>
            <h3>Send a message</h3>
          </div>
          <label>
            Full name
            <input autoComplete="name" {...register('name')} />
            {errors.name && <span className="pf-field-error">{errors.name.message}</span>}
          </label>
          <label>
            Email
            <input type="email" autoComplete="email" {...register('email')} />
            {errors.email && <span className="pf-field-error">{errors.email.message}</span>}
          </label>
          <label>
            Message
            <textarea rows={4} {...register('message')} />
            {errors.message && <span className="pf-field-error">{errors.message.message}</span>}
          </label>
          <button type="submit" className="pf-btn pf-btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send message'} <ArrowUpRight aria-hidden="true" />
          </button>
        </form>
      </Reveal>
    </section>
  );
}
