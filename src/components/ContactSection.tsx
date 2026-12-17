import { FormEvent, RefObject, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/ruzbaData';

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  topic: 'General Hello',
  message: '',
};

export function ContactSection({ nameInputRef }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'github' | 'linkedin' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'github' | 'linkedin') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setError('Please enter your name so I know who is writing.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please write a brief message of at least 10 characters.');
      return;
    }

    setError(null);
    setSubmittedName(trimmedName);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setError(null);
    setSubmittedName(null);
  };

  const mailtoHref = `mailto:${STUDENT_PROFILE.email}?subject=${encodeURIComponent(
    `[${form.topic}] Note from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <section id="contact" className="border-t border-[#F3C8D8] bg-[#FFF5F8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6A525C]">03. Contact</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-tight text-[#1C1518] [text-wrap:balance]">
              Let&apos;s start a conversation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57424B]">
              Whether you are reaching out about school projects, creative
              collaborations, holiday opportunities between 12 Dec and 26
              January, or just want to say hello, I&apos;d love to hear from
              you.
            </p>

            <div className="mt-8 divide-y divide-[#F3C8D8] border-t border-b border-[#F3C8D8]">
              {/* Direct Email Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs font-medium text-[#6A525C]">Direct Email</p>
                  <a
                    href={`mailto:${STUDENT_PROFILE.email}`}
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1518] hover:text-[#BE185D] transition-colors"
                  >
                    <span>{STUDENT_PROFILE.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8E6F7D]" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(STUDENT_PROFILE.email, 'email')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#F3C8D8] bg-white px-3 py-1.5 text-xs font-medium text-[#3B2A32] whitespace-nowrap shrink-0 transition-colors hover:border-[#E5A7BF] hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8E6F7D]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Handle Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs font-medium text-[#6A525C]">GitHub</p>
                  <a
                    href={STUDENT_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1518] hover:text-[#BE185D] transition-colors"
                  >
                    <span>{STUDENT_PROFILE.githubLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8E6F7D]" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(STUDENT_PROFILE.githubUrl, 'github')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#F3C8D8] bg-white px-3 py-1.5 text-xs font-medium text-[#3B2A32] whitespace-nowrap shrink-0 transition-colors hover:border-[#E5A7BF] hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
                >
                  {copiedField === 'github' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8E6F7D]" aria-hidden="true" />
                      <span>Copy URL</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Status Row */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs font-medium text-[#6A525C]">LinkedIn</p>
                  <p className="mt-0.5 text-sm font-medium text-[#6A525C]">
                    {STUDENT_PROFILE.linkedinStatus}
                  </p>
                </div>
              </div>

              {/* Location & Availability */}
              <div className="py-4">
                <p className="text-xs font-medium text-[#6A525C]">Location &amp; Availability</p>
                <p className="mt-0.5 text-sm font-medium text-[#1C1518]">
                  {STUDENT_PROFILE.location} · {STUDENT_PROFILE.availability}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F3C8D8] bg-white p-6 sm:p-8">
              {submittedName ? (
                <div className="py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F3C8D8] bg-[#FFEBF2] text-[#BE185D]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#1C1518]">
                    Thank you, {submittedName}.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57424B]">
                    Your note has been prepared. You can send it right away in
                    your email client or write another message here.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F3C8D8] bg-white px-4 py-2.5 text-sm font-medium text-[#3B2A32] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FFF5F8] hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#3B2A32]"
                      >
                        Your name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (error) setError(null);
                        }}
                        placeholder="Alex Morgan"
                        className="mt-2 block w-full rounded-lg border border-[#F3C8D8] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#1C1518] placeholder:text-[#9D808D] transition-colors focus:border-[#BE185D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#3B2A32]"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (error) setError(null);
                        }}
                        placeholder="alex@university.edu"
                        className="mt-2 block w-full rounded-lg border border-[#F3C8D8] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#1C1518] placeholder:text-[#9D808D] transition-colors focus:border-[#BE185D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#3B2A32]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-2 block w-full rounded-lg border border-[#F3C8D8] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#1C1518] transition-colors focus:border-[#BE185D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]/20"
                    >
                      <option value="General Hello">General Hello</option>
                      <option value="Holiday Availability (12 Dec – 26 Jan)">
                        Holiday Availability (12 Dec – 26 Jan)
                      </option>
                      <option value="School & Club Collaboration">School &amp; Club Collaboration</option>
                      <option value="Design & Code Feedback">Design &amp; Code Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#3B2A32]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (error) setError(null);
                      }}
                      placeholder="Write a brief note..."
                      className="mt-2 block w-full resize-y rounded-lg border border-[#F3C8D8] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#1C1518] placeholder:text-[#9D808D] transition-colors focus:border-[#BE185D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]/20"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#6A525C]">
                      Available 12 Dec – 26 January · Adelaide, SA.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
