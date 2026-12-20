import { useState } from 'react';
import type { FormEvent } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  EMAIL,
  OFFICE_ADDRESS,
  PBPARTNERS_URL,
} from '../constants';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const INTERESTS = ['Real Estate', 'Insurance', 'Both'] as const;

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: PHONE_DISPLAY,
    href: PHONE_TEL,
    external: false,
  },
  {
    icon: Mail,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
];

export function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>('Real Estate');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    const { error } = await supabase
      .from('callback_requests')
      .insert({ name: name.trim(), phone: phone.trim(), interest });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setName('');
    setPhone('');
  }

  return (
    <section id="contact" className="border-t border-charcoal/8">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal">
          <p className="text-[11px] uppercase tracking-widest2 text-gold">Contact &amp; Office</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
            Let&rsquo;s <span className="italic text-gold">talk.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-2 md:gap-16">
          {/* Contact grid */}
          <div className="reveal space-y-0">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex min-h-16 items-center gap-4 border-b border-charcoal/8 py-5 transition-colors duration-300 hover:border-gold/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-widest2 text-slategray">{label}</span>
                  <span className="mt-1 block truncate text-sm font-medium text-charcoal transition-colors group-hover:text-gold sm:text-[15px]">
                    {value}
                  </span>
                </span>
              </a>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-16 items-center gap-4 border-b border-charcoal/8 py-5 transition-colors duration-300 hover:border-gold/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                <Phone size={18} strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-widest2 text-slategray">WhatsApp</span>
                <span className="mt-1 block text-sm font-medium text-charcoal transition-colors group-hover:text-gold sm:text-[15px]">
                  Chat instantly on WhatsApp
                </span>
              </span>
            </a>

            <div className="flex min-h-16 items-center gap-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                <MapPin size={18} strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-widest2 text-slategray">Office</span>
                <span className="mt-1 block text-sm leading-relaxed text-charcoal sm:text-[15px]">
                  {OFFICE_ADDRESS}
                </span>
              </span>
            </div>
          </div>

          {/* Callback form */}
          <div className="reveal rounded-2xl border border-charcoal/10 bg-white p-8 sm:p-10">
            <h3 className="font-serif text-2xl text-charcoal">Request a Callback</h3>
            <p className="mt-2 text-sm text-slategray">Leave your details and Mohit will call you back.</p>

            {status === 'success' ? (
              <div className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-gold/30 bg-gold/5 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check size={18} strokeWidth={2} />
                </span>
                <div>
                  <p className="font-medium text-charcoal">Request received.</p>
                  <p className="mt-1 text-sm text-slategray">
                    Thank you — Mohit will reach out to you shortly.
                  </p>
                </div>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-1 text-sm font-medium text-gold underline-offset-4 hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="cb-name" className="text-[10px] uppercase tracking-widest2 text-slategray">
                    Name
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 min-h-12 w-full rounded-lg border border-charcoal/15 bg-cream px-4 text-sm text-charcoal outline-none transition-colors duration-300 placeholder:text-charcoal/30 focus:border-gold"
                  />
                </div>

                <div>
                  <label htmlFor="cb-phone" className="text-[10px] uppercase tracking-widest2 text-slategray">
                    Phone
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="mt-2 min-h-12 w-full rounded-lg border border-charcoal/15 bg-cream px-4 text-sm text-charcoal outline-none transition-colors duration-300 placeholder:text-charcoal/30 focus:border-gold"
                  />
                </div>

                <div>
                  <label htmlFor="cb-interest" className="text-[10px] uppercase tracking-widest2 text-slategray">
                    Interest
                  </label>
                  <select
                    id="cb-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value as (typeof INTERESTS)[number])}
                    className="mt-2 min-h-12 w-full appearance-none rounded-lg border border-charcoal/15 bg-cream px-4 text-sm text-charcoal outline-none transition-colors duration-300 focus:border-gold"
                  >
                    {INTERESTS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600">
                    Something went wrong. Please try again, or reach Mohit directly on WhatsApp.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-8 text-sm font-medium text-cream transition-all duration-300 hover:bg-black hover:shadow-lg hover:shadow-charcoal/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    'Request Callback'
                  )}
                </button>
              </form>
            )}

            <p className="mt-6 border-t border-charcoal/8 pt-5 text-xs leading-relaxed text-slategray">
              Prefer a quote right away?{' '}
              <a
                href={PBPARTNERS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-gold underline-offset-4 hover:underline"
              >
                Visit the PBPartners profile
                <ArrowUpRight size={12} strokeWidth={1.5} />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
