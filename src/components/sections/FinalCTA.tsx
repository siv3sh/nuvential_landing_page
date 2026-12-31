import { useCallback, useRef, useState, type FormEvent } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { CONTACT } from '@/data/content';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const FIELDS = ['name', 'email', 'projectType', 'message'] as const;

const EMPTY_FORM: FormData = { name: '', email: '', projectType: '', message: '' };

const SEND_TIMEOUT_MS = 15000;

/** Sends the enquiry through our own function (api/contact.js). False if it did not go out. */
async function sendFromSite(data: FormData) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.ok && (await res.json()).success === true;
  } catch {
    return false;
  }
}

/** Sends the enquiry to CONTACT.email, with Web3Forms as the backup. Throws unless it was accepted. */
async function sendEnquiry(data: FormData, isBot: boolean) {
  if (!isBot && (await sendFromSite(data))) return;

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: CONTACT.web3formsKey,
      from_name: 'Nuential website',
      name: data.name.trim(),
      email: data.email.trim(),
      project_type: data.projectType,
      message: data.message.trim(),
      subject: `Project enquiry: ${data.projectType}`,
      ...(isBot && { botcheck: true }),
    }),
  });
  const result = await res.json();
  if (!res.ok || result.success !== true) throw new Error('Not accepted');
}

/** The same enquiry as a ready-to-send email, offered when sending fails. */
function mailtoHref(data: FormData) {
  const body = `${data.message.trim()}\r\n\r\nName: ${data.name.trim()}\r\nEmail: ${data.email.trim()}`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Project enquiry: ${data.projectType}`)}&body=${encodeURIComponent(body)}`;
}

export function FinalCTA() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  // Stable, so it runs once when the heading appears and not on every render.
  const focusOnMount = useCallback((el: HTMLElement | null) => el?.focus({ preventScroll: true }), []);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.message.trim()) newErrors.message = 'Please tell us about your project';
    setErrors(newErrors);
    const firstInvalid = FIELDS.find((field) => newErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
    }
    return !firstInvalid;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending' || !validate()) return;
    setStatus('sending');
    try {
      await sendEnquiry(formData, honeypotRef.current?.checked ?? false);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  function startAgain() {
    setFormData(EMPTY_FORM);
    setStatus('idle');
  }

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const inputClass =
    'w-full rounded-xl border bg-bg-base px-4 py-3 text-base text-text-heading placeholder:text-text-muted transition-colors focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary';

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px]"
          style={{
            background: 'radial-gradient(ellipse, #C7D2FE 0%, #A7F3D0 50%, transparent 70%)',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="px-1 sm:px-0 lg:sticky lg:top-32"
        >
          <h2 className="text-2xl-display font-semibold text-text-heading text-balance">
            {CONTACT.heading}{' '}
            <span className="accent-serif gradient-text">{CONTACT.subheading}</span>
          </h2>
          <p className="mt-4 text-lg text-text-body text-balance">
            {CONTACT.description}
          </p>

          <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            {CONTACT.nextSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white font-display text-sm font-bold text-text-heading shadow-soft">
                  {i + 1}
                </span>
                <span className="pt-1 text-[15px] text-text-heading sm:text-base">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-medium text-white shadow-soft transition-colors hover:bg-emerald-800 sm:py-2.5"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white px-4 py-3 text-sm font-medium text-text-heading shadow-soft transition-colors hover:border-border-strong sm:py-2.5"
            >
              <Mail size={16} className="text-brand-primary" />
              {CONTACT.email}
            </a>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="rounded-3xl border border-border-subtle bg-white p-5 shadow-lifted sm:rounded-4xl sm:p-7 lg:p-10"
        >
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <m.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex flex-col items-center py-12 text-center"
              >
                <m.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-brand-primary ring-1 ring-indigo-100">
                    <Check size={28} />
                  </span>
                </m.div>
                <h3
                  ref={focusOnMount}
                  tabIndex={-1}
                  className="mt-6 text-2xl font-bold text-text-heading focus:outline-none"
                >
                  Message sent
                </h3>
                <p className="mt-3 max-w-sm text-base text-text-body">
                  Thanks, {formData.name.trim()}. We usually reply within two working days, to{' '}
                  <span className="break-words">{formData.email.trim()}</span>.
                </p>
                <button
                  type="button"
                  onClick={startAgain}
                  className="mt-5 py-2 text-sm font-medium text-brand-primary hover:text-text-heading"
                >
                  Send another message
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
                noValidate
              >
                {/* Name */}
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-text-heading">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your name"
                    className={`${inputClass} ${errors.name ? 'border-rose-600' : 'border-border-subtle'}`}
                  />
                  {errors.name && <p id="name-error" className="mt-1.5 text-sm text-rose-600">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-heading">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@company.com"
                    className={`${inputClass} ${errors.email ? 'border-rose-600' : 'border-border-subtle'}`}
                  />
                  {errors.email && <p id="email-error" className="mt-1.5 text-sm text-rose-600">{errors.email}</p>}
                </div>

                {/* Project type */}
                <div>
                  <label htmlFor="projectType" className="mb-2 block text-sm font-medium text-text-heading">
                    Project type
                  </label>
                  <select
                    id="projectType"
                    value={formData.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    aria-invalid={!!errors.projectType}
                    aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                    className={`${inputClass} ${errors.projectType ? 'border-rose-600' : 'border-border-subtle'} ${
                      !formData.projectType ? 'text-text-muted' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {CONTACT.projectTypes.map((type) => (
                      <option key={type} value={type} className="text-text-heading">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p id="projectType-error" className="mt-1.5 text-sm text-rose-600">{errors.projectType}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-text-heading">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    maxLength={1500}
                    placeholder="What are you building, for whom, and by when?"
                    className={`${inputClass} resize-none ${errors.message ? 'border-rose-600' : 'border-border-subtle'}`}
                  />
                  {errors.message && <p id="message-error" className="mt-1.5 text-sm text-rose-600">{errors.message}</p>}
                </div>

                {/* Hidden from people; Web3Forms ignores bots that tick it */}
                <input ref={honeypotRef} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {status === 'failed' && (
                  <p role="alert" className="text-sm text-rose-600">
                    We couldn’t confirm your message was sent. Try again, or{' '}
                    <a href={mailtoHref(formData)} className="font-medium underline underline-offset-2">
                      email it to {CONTACT.email}
                    </a>
                    .
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  aria-disabled={status === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-text-heading px-4 py-3.5 font-display text-base max-[359px]:text-sm font-medium text-white shadow-lifted transition-colors duration-300 hover:bg-brand-primary aria-disabled:cursor-wait aria-disabled:opacity-70"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <ArrowRight size={18} />
                </button>
                <p className="text-center text-sm text-text-muted">
                  Sent to {CONTACT.email}.
                </p>
              </m.form>
            )}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  );
}
