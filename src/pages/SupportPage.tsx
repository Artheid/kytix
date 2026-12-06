import { ArrowUpRight, ChevronDown, Copy, Mail, Search, Send } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { ThemeToggle } from '../components/ThemeToggle';
import { useToast } from '../components/ToastProvider';
import { BRAND_LINKS } from '../types/omnikit';

interface SupportPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const FAQS = [
  {
    q: 'Does OmniKit send my JSON, passwords, or JWT tokens to a server?',
    a: 'No. Every tool in OmniKit runs 100% inside your browser using native JavaScript, Web Crypto (SubtleCrypto), and local DOM APIs. Zero payloads or tokens leave your device.',
  },
  {
    q: 'How do Dark and Light themes persist across sessions?',
    a: 'OmniKit toggles the standard "dark" class on the root document element and stores your preference locally in browser storage so subsequent visits match immediately without flash.',
  },
  {
    q: 'Where can I download other Artheid Studio applications?',
    a: 'You can browse and install our broader catalog on Artheid Store — PleyApp at https://pleyapp.artheid.workers.dev.',
  },
  {
    q: 'How can I report a bug or request a new utility for OmniKit?',
    a: 'Use the message composer on this page, visit our dedicated Support Portal at https://support.artheid.workers.dev, or email artheidstudio@gmail.com directly.',
  },
];

export function SupportPage({ isDark, onToggleTheme }: SupportPageProps) {
  const { showToast } = useToast();
  const [faqQuery, setFaqQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [faqQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_LINKS.email);
      showToast('Support email copied', 'success', BRAND_LINKS.email);
    } catch {
      showToast('Unable to copy email', 'error');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      showToast('Please include a subject and message', 'error');
      return;
    }
    const mailtoSubject = encodeURIComponent(`[OmniKit] ${subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `${name.trim() ? `From: ${name.trim()}\n\n` : ''}${message.trim()}`
    );
    window.location.href = `mailto:${BRAND_LINKS.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    showToast('Prepared email draft for Artheid Studio', 'success', BRAND_LINKS.email);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 md:flex-row md:items-end dark:border-gray-800">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
            Artheid Studio · Support & Contact
          </p>
          <h1 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-zinc-100">
            Help center, privacy answers, and direct studio contact.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-zinc-400">
            Need assistance with OmniKit or PleyApp? Search common questions below, open our dedicated support portal, or send a direct note to Artheid Studio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={BRAND_LINKS.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gray-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>Support Portal</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Searchable FAQ */}
        <section aria-labelledby="faq-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id="faq-heading" className="font-display text-xl font-bold text-gray-900 dark:text-zinc-100">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search support questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search questions (privacy, theme, PleyApp)..."
              className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
            />
          </div>

          <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white shadow-sm dark:divide-gray-800 dark:border-gray-800 dark:bg-zinc-900/70">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 dark:text-zinc-100 dark:hover:bg-zinc-800/40"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-6 text-center text-sm text-gray-500 dark:text-zinc-400">
                <p>No support topics match "{faqQuery}".</p>
                <button
                  type="button"
                  onClick={() => setFaqQuery('')}
                  className="mt-2 font-medium text-gray-900 underline underline-offset-4 dark:text-zinc-200"
                >
                  Reset search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Direct Contact Composer */}
        <section aria-labelledby="contact-heading" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/70">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 dark:border-gray-800">
            <div>
              <h2 id="contact-heading" className="font-display text-xl font-bold text-gray-900 dark:text-zinc-100">
                Contact Artheid Studio
              </h2>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
                Opens your default mail client addressed to {BRAND_LINKS.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-gray-200 px-3 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy email</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-gray-700 dark:text-zinc-300">
                Your Name (optional)
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-300"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-gray-700 dark:text-zinc-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Feature request or feedback"
                className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 bg-transparent px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-300"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-gray-700 dark:text-zinc-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe how we can help..."
                className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-transparent p-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-300"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={`mailto:${BRAND_LINKS.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_LINKS.email}</span>
              </a>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
