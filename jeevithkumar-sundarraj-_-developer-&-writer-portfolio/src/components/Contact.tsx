import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<'success' | 'error' | null>(null);
  const [gmailUrl, setGmailUrl] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusKind('error');
      setStatusMessage('Please fill in your name, email, and message.');
      setGmailUrl(null);
      setMailtoUrl(null);
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    const directMailto = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    const webGmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${subject}&body=${body}`;

    setMailtoUrl(directMailto);
    setGmailUrl(webGmail);

    try {
      const link = document.createElement('a');
      link.href = directMailto;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback action links remain visible in the status box below
    }

    setStatusKind('success');
    setStatusMessage(`Email draft prepared for ${PROFILE.email}.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            Get in Touch
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Contact Me
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Open to software engineering, web development, mechatronics plant roles, and technical writing collaborations.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact_name"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact_name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[#5F6670] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact_email"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact_email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[#5F6670] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact_message"
                className="block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact_message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message or project details"
                className="mt-2 w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[#5F6670] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {statusMessage && (
              <div
                role="status"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5 text-xs space-y-2"
              >
                <p
                  className={`font-medium ${
                    statusKind === 'error' ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {statusMessage}
                </p>
                {statusKind === 'success' && (gmailUrl || mailtoUrl) && (
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    {mailtoUrl && (
                      <a
                        href={mailtoUrl}
                        className="font-semibold text-[var(--accent)] hover:underline"
                      >
                        Open Email Client
                      </a>
                    )}
                    {gmailUrl && (
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                      >
                        Compose in Gmail
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#0E1012] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Send Message
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[#3B424B]">
              <div className="flex items-center gap-4 min-w-0">
                <Mail className="h-5 w-5 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">Email</h3>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[#3B424B] shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[#3B424B]"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</h3>
                <p className="mt-0.5 truncate text-sm text-[var(--text-secondary)]">
                  linkedin.com/in/jeevithkumar-sundarraj-28ba48327
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[#3B424B]"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">GitHub</h3>
                <p className="mt-0.5 truncate text-sm text-[var(--text-secondary)]">
                  github.com/JEEVITH007TECH
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <MapPin className="h-5 w-5 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">Location</h3>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  {PROFILE.shortLocation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
