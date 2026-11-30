import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Github, Instagram, Linkedin, LoaderCircle, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copyError, setCopyError] = useState('');

  const configured = Boolean(supabaseUrl && supabaseAnonKey);

  const handleCopy = async (label: string, value: string) => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const copyInput = document.createElement('textarea');
      copyInput.value = value;
      copyInput.setAttribute('readonly', '');
      copyInput.style.position = 'fixed';
      copyInput.style.opacity = '0';
      try {
        document.body.appendChild(copyInput);
        copyInput.select();
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        copyInput.remove();
      }
    }

    if (!copied) {
      setCopyError(`Could not copy ${label.toLowerCase()}. Select the text to copy it.`);
      return;
    }

    setCopiedField(label);
    setCopyError('');
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback('');

    // Quiet honeypot: ordinary visitors never see or fill this field.
    if (website.trim()) {
      setStatus('success');
      setFeedback('Thanks for reaching out. Your message has been received.');
      return;
    }

    if (!configured) {
      setStatus('error');
      setFeedback('The contact service is not configured yet. Please try again later.');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey!,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error('Supabase contact submission failed:', response.status, detail);
        throw new Error('The message could not be sent. Please try again or email me directly.');
      }

      setStatus('success');
      setFeedback('Message sent successfully. Thank you for reaching out!');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      setStatus('error');
      setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  };

  const fieldClass = 'mt-2 w-full rounded-xl border border-white/15 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-white/50 focus:bg-white/[0.06]';
  const labelClass = 'contact-page__field-label block text-xs font-medium tracking-wide text-white/65';

  return (
    <section className="contact-page mx-auto min-h-[70vh] w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24" aria-labelledby="contact-heading">
      <div className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="contact-page__text-subtle mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-white/40">Get in touch</p>
          <h1 id="contact-heading" className="contact-page__text-primary max-w-lg text-4xl font-semibold tracking-tight text-white sm:text-5xl">Let’s start a conversation.</h1>
          <p className="contact-page__text-muted mt-6 max-w-md text-sm leading-7 text-white/55">
            Have a question, an opportunity, a research idea, or simply want to connect? Send me a message and I’ll get back to you.
          </p>

          <div className="mt-10">
            <h2 className="contact-page__text-subtle mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Connect</h2>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/sajidaman01/" target="_blank" rel="noreferrer" aria-label="LinkedIn: sajidaman01" className="contact-page__social-link inline-flex min-w-0 max-w-full items-center gap-3 rounded-xl border border-white/10 px-3 py-3 text-sm text-white/70 transition hover:border-white/35 hover:bg-white/[0.05] hover:text-white sm:px-4">
                <Linkedin className="h-4 w-4" /> <span className="flex flex-col"><span className="contact-page__social-label text-xs text-white/45">LinkedIn</span><span className="contact-page__text-primary font-medium text-white">sajidaman01</span></span>
              </a>
              <a href="https://www.instagram.com/seyfe4t/" target="_blank" rel="noreferrer" aria-label="Instagram: seyfe4t" className="contact-page__social-link inline-flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/70 transition hover:border-white/35 hover:bg-white/[0.05] hover:text-white">
                <Instagram className="h-4 w-4" /> <span className="flex flex-col"><span className="contact-page__social-label text-xs text-white/45">Instagram</span><span className="contact-page__text-primary font-medium text-white">seyfe4t</span></span>
              </a>
              <a href="https://github.com/sajidaman" target="_blank" rel="noreferrer" aria-label="GitHub: sajidaman" className="contact-page__social-link inline-flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/70 transition hover:border-white/35 hover:bg-white/[0.05] hover:text-white">
                <Github className="h-4 w-4" /> <span className="flex flex-col"><span className="contact-page__social-label text-xs text-white/45">GitHub</span><span className="contact-page__text-primary font-medium text-white">sajidaman</span></span>
              </a>
              <a href="https://x.com/seyfe4t" target="_blank" rel="noreferrer" aria-label="X: seyfe4t" className="contact-page__social-link inline-flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/70 transition hover:border-white/35 hover:bg-white/[0.05] hover:text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
                </svg>
                <span className="flex flex-col"><span className="contact-page__social-label text-xs text-white/45">X</span><span className="contact-page__text-primary font-medium text-white">seyfe4t</span></span>
              </a>
            </div>
            <div className="mt-5 grid max-w-md gap-4">
              {[
                {
                  label: 'Email',
                  value: PROFILE.email,
                  href: `mailto:${PROFILE.email}`,
                  id: 'contact-copy-email',
                },
                {
                  label: 'ORCID',
                  value: PROFILE.orcid,
                  href: `https://orcid.org/${PROFILE.orcid}`,
                  id: 'contact-copy-orcid',
                },
              ].map(({ label, value, href, id }) => (
                <div key={id}>
                  <p
                    id={`${id}-label`}
                    className="contact-page__field-label mb-1.5 block text-xs font-medium tracking-wide text-white/65"
                  >
                    {label}
                  </p>
                  <div className="flex overflow-hidden rounded-xl border border-white/15 bg-white/[0.035]">
                    {label === 'ORCID' ? (
                      <span
                        id={id}
                        aria-labelledby={`${id}-label`}
                        className="contact-page__copy-input min-w-0 flex-1 select-text truncate px-3 py-3 font-mono text-xs text-white"
                      >
                        {value}
                      </span>
                    ) : (
                      <a
                        id={id}
                        href={href}
                        aria-labelledby={`${id}-label`}
                        className="contact-page__copy-input min-w-0 flex-1 truncate border-0 bg-transparent px-3 py-3 font-mono text-xs text-white outline-none focus-visible:underline"
                      >
                        {value}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleCopy(label, value)}
                      aria-label={copiedField === label ? `${label} copied` : `Copy ${label}`}
                      title={copiedField === label ? 'Copied' : `Copy ${label}`}
                      className="contact-page__copy-button inline-flex h-11 w-11 shrink-0 items-center justify-center border-l border-white/15 text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none"
                    >
                      {copiedField === label ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {copyError && (
              <p className="contact-page__copy-error mt-2 text-xs text-rose-300" role="status">
                {copyError}
              </p>
            )}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-6 lg:p-8">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <h2 className="contact-page__text-primary text-lg font-semibold text-white">Send a message</h2>
              <p className="contact-page__text-subtle mt-1 text-xs text-white/40">All fields are required.</p>
            </div>
            <Send className="contact-page__text-subtle h-5 w-5 text-white/45" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Your name
                <input className={fieldClass} name="name" autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
              </label>
              <label className={labelClass}>
                Email address
                <input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
              </label>
            </div>
            <label className={labelClass}>
              Subject
              <input className={fieldClass} name="subject" required minLength={3} maxLength={160} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What would you like to discuss?" />
            </label>
            <label className={labelClass}>
              Message
              <textarea className={`${fieldClass} min-h-36 resize-y leading-6`} name="message" required minLength={10} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message here…" />
              <span className="contact-page__text-subtle mt-1 block text-right text-[10px] text-white/30">{message.length}/5000</span>
            </label>

            <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
            </div>

            <button type="submit" disabled={status === 'sending'} className="contact-page__submit-button inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
              {status === 'sending' ? <><LoaderCircle className="h-4 w-4 animate-spin" />Sending…</> : <>Send message <ArrowUpRight className="h-4 w-4" /></>}
            </button>

            {feedback && (
              <div role="status" aria-live="polite" className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-xs leading-5 ${status === 'success' ? 'border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200' : 'border-rose-400/20 bg-rose-400/[0.06] text-rose-200'}`}>
                {status === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{feedback}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
