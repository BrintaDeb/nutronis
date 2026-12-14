import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { AdminSiteSettings, TherapeuticArea } from '../types/pharma';
import {
  getOfficeStatusIST,
  sanitizePhoneForWhatsApp,
} from '../utils/pharmaLogic';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  siteSettings: AdminSiteSettings;
  onFilterByArea: (area: TherapeuticArea) => void;
  onOpenPharmacovigilance: () => void;
  onOpenB2bDrawer: () => void;
  onOpenPartnerTab: (tab: 'hcp' | 'distributor') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  siteSettings,
  onFilterByArea,
  onOpenPharmacovigilance,
  onOpenB2bDrawer,
  onOpenPartnerTab,
  onOpenAdmin,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'error' | 'subscribed'
  >('idle');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const officeStatus = useMemo(() => getOfficeStatusIST(), []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  const handleCopyAddress = async () => {
    const fullText = `${siteSettings.companyLegalName}, ${siteSettings.officeAddress}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryTel = siteSettings.hotlinePhone.replace(/[^+\d]/g, '');
  const secondaryTel = siteSettings.secondaryPhone.replace(/[^+\d]/g, '');
  const whatsappDigits = sanitizePhoneForWhatsApp(siteSettings.hotlinePhone);
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hello Nutronis Lifesciences Agartala Desk, I would like assistance with formulations / wholesale inquiry.'
  )}`;

  return (
    <footer
      id="contact"
      className="obsidian-aurora-surface relative overflow-hidden border-t border-white/10 text-[#E6F0ED]"
    >
      {/* Top Luminous Emerald-to-Champagne Divider Rim */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-80"
      />

      {/* Ambient Architectural Grid & Compositor-Only Breathing Orbs */}
      <div
        aria-hidden="true"
        className="obsidian-grid-overlay pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#14B8A6]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="aurora-orb-delayed pointer-events-none absolute right-[-6rem] bottom-24 h-96 w-96 rounded-full bg-[#D9B36C]/12 blur-3xl"
      />

      {/* 07 · Flagship Corporate Headquarters, Timings & Direct Desk */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#9BB7B1] uppercase">
                    <span className="text-[#D9B36C]">07</span>
                    <span>·</span>
                    <span>Corporate Headquarters &amp; Timings</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      officeStatus.isOpen
                        ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                        : 'border-[#D9B36C]/35 bg-[#D9B36C]/10 text-[#F1D59B]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        officeStatus.isOpen ? 'bg-emerald-400' : 'bg-[#D9B36C]'
                      }`}
                    />
                    <span>{officeStatus.label}</span>
                    <span className="hidden opacity-75 sm:inline">
                      · {officeStatus.detail}
                    </span>
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {siteSettings.companyLegalName}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#A8C1BB]">
                  WHO-GMP Pharmaceutical &amp; Nutraceutical Manufacturer · Agartala Flagship Desk for Direct Patient Care, Institutional Supply &amp; PCD Franchise Distribution.
                </p>
              </div>

              {/* Mobile-First 44px Quick Action Cluster */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={`tel:${primaryTel}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 text-xs font-medium text-white backdrop-blur-md transition-all hover:border-[#7DD3C0]/50 hover:bg-white/[0.12] active:scale-[0.98]"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#7DD3C0]" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/12 px-4 text-xs font-medium text-emerald-100 backdrop-blur-md transition-all hover:border-emerald-400/50 hover:bg-emerald-500/20 active:scale-[0.98]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy corporate headquarters address"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 text-xs font-medium text-white backdrop-blur-md transition-all hover:border-[#D9B36C]/50 hover:bg-white/[0.12] active:scale-[0.98]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7DD3C0]" aria-hidden="true" />
                      <span className="text-[#7DD3C0]">Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D9B36C]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
                <a
                  href={siteSettings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B6B63] to-[#11867C] px-4 text-xs font-semibold text-white shadow-[0_12px_24px_-10px_rgba(20,184,166,0.55)] transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#F1D59B]" aria-hidden="true" />
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3 opacity-85" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* 3 Frosted Obsidian-Glass HQ Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
            {/* Card 1: Registered Office Address */}
            <ScrollReveal delay={0.04}>
              <div className="dark-glass-panel group flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14B8A6]/30 bg-[#14B8A6]/12 text-[#7DD3C0]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Registered Office Address
                      </div>
                      <div className="font-mono text-[11px] text-[#8DA8A2]">
                        Agartala · West Tripura
                      </div>
                    </div>
                  </div>
                  <address className="mt-4 not-italic text-sm leading-relaxed text-[#E6F0ED]">
                    {siteSettings.officeAddress}
                  </address>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 font-mono text-[11px] text-[#9BB7B1] tabular-nums">
                  <span>23.8311° N, 91.2658° E</span>
                  <span className="rounded-md border border-[#D9B36C]/30 bg-[#D9B36C]/10 px-2 py-0.5 text-[#F1D59B]">
                    PIN 799001
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Direct Phone & Email Desk */}
            <ScrollReveal delay={0.1}>
              <div className="dark-glass-panel flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D9B36C]/30 bg-[#D9B36C]/12 text-[#F1D59B]">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Direct Phone &amp; Email Desk
                      </div>
                      <div className="font-mono text-[11px] text-[#8DA8A2]">
                        B2C Support &amp; Institutional Trade
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm">
                    <a
                      href={`tel:${primaryTel}`}
                      className="flex min-h-[40px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 transition-colors hover:border-[#7DD3C0]/40 hover:bg-white/[0.08]"
                    >
                      <span className="text-xs text-[#9BB7B1]">Primary</span>
                      <span className="font-mono text-sm font-semibold text-[#7DD3C0] tabular-nums">
                        {siteSettings.hotlinePhone}
                      </span>
                    </a>
                    {siteSettings.secondaryPhone && (
                      <a
                        href={`tel:${secondaryTel}`}
                        className="flex min-h-[40px] items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 transition-colors hover:border-[#7DD3C0]/40 hover:bg-white/[0.08]"
                      >
                        <span className="text-xs text-[#9BB7B1]">Alternate</span>
                        <span className="font-mono text-sm font-medium text-white tabular-nums">
                          {siteSettings.secondaryPhone}
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5">
                  <a
                    href={`mailto:${siteSettings.hotlineEmail}`}
                    className="flex items-center gap-2 font-mono text-xs text-[#E6F0ED] transition-colors hover:text-[#7DD3C0]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#7DD3C0]" aria-hidden="true" />
                    <span className="truncate">{siteSettings.hotlineEmail}</span>
                  </a>
                  {siteSettings.registeredEmail &&
                    siteSettings.registeredEmail !== siteSettings.hotlineEmail && (
                      <a
                        href={`mailto:${siteSettings.registeredEmail}`}
                        className="flex items-center gap-2 font-mono text-xs text-[#9BB7B1] transition-colors hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#8DA8A2]" aria-hidden="true" />
                        <span className="truncate">{siteSettings.registeredEmail}</span>
                      </a>
                    )}
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Hours & Corporate Registry */}
            <ScrollReveal delay={0.16}>
              <div className="dark-glass-panel flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14B8A6]/30 bg-[#14B8A6]/12 text-[#7DD3C0]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Hours &amp; Corporate Registry
                      </div>
                      <div className="font-mono text-[11px] text-[#8DA8A2]">
                        Indian Standard Time (IST)
                      </div>
                    </div>
                  </div>

                  <div
                    data-testid="office-hours-summary"
                    className="mt-4 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-xs font-medium text-white"
                  >
                    {siteSettings.openingHours}
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 text-[11px]">
                    <div className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2">
                      <span className="block text-[#8DA8A2]">Mon – Sat</span>
                      <span className="mt-0.5 block font-mono font-medium text-[#E6F0ED] tabular-nums">
                        09:00 – 18:30
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2">
                      <span className="block text-[#8DA8A2]">Sunday</span>
                      <span className="mt-0.5 block font-mono font-medium text-[#D9B36C]">
                        Closed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5 font-mono text-[11px] text-[#9BB7B1]">
                  <Building2
                    className="h-3.5 w-3.5 shrink-0 text-[#D9B36C]"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    CIN: {siteSettings.cinNumber} · Est. 2019
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Frosted Pharmacovigilance & Prescription Safety Ribbon */}
      <div className="relative z-10 border-b border-white/10 bg-white/[0.03] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#B6CCC6]">
            <Sparkles
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9B36C]"
              aria-hidden="true"
            />
            <p>
              Prescription (Rx) formulations require a valid registered physician&apos;s prescription or licensed B2B institutional order.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPharmacovigilance}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D9B36C]/35 bg-[#D9B36C]/12 px-4 text-xs font-medium text-[#F5DFAD] transition-all hover:border-[#D9B36C]/60 hover:bg-[#D9B36C]/20 active:scale-[0.98] md:w-auto"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-[#D9B36C]" aria-hidden="true" />
            <span>Report Adverse Event</span>
          </button>
        </div>
      </div>

      {/* Flagship Brand Directory & Clinical Briefs */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-14 lg:px-8 lg:pb-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Column 1: Formulations */}
          <div>
            <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#D9B36C] uppercase">
              Formulations
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8C1BB]">
              {(
                [
                  'Cardiology',
                  'Neuro-Wellness',
                  'Immunity',
                  'Dermatology',
                  'Orthopedics',
                  'Metabolic Health',
                ] as TherapeuticArea[]
              ).map((area) => (
                <li key={area}>
                  <a
                    href="#formulations"
                    onClick={() => onFilterByArea(area)}
                    className="inline-flex items-center gap-1.5 py-0.5 transition-colors hover:text-white"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quality & Safety */}
          <div>
            <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#D9B36C] uppercase">
              Quality &amp; Safety
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A8C1BB]">
              <li>
                <a href="#science" className="inline-block py-0.5 transition-colors hover:text-white">
                  WHO-GMP Standards
                </a>
              </li>
              <li>
                <a href="#science" className="inline-block py-0.5 transition-colors hover:text-white">
                  R&amp;D Pipeline
                </a>
              </li>
              <li>
                <a href="#verify-batch" className="inline-block py-0.5 transition-colors hover:text-white">
                  Verify Batch
                </a>
              </li>
              <li>
                <a href="#clinical-faq" className="inline-block py-0.5 transition-colors hover:text-white">
                  Clinical FAQ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPharmacovigilance}
                  className="py-0.5 text-left transition-colors hover:text-white"
                >
                  Pharmacovigilance
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals */}
          <div className="col-span-2 sm:col-span-1">
            <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#D9B36C] uppercase">
              Partner Portals
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#A8C1BB] sm:block sm:space-y-2.5">
              <li>
                <a
                  href="#partner-hub"
                  onClick={() => onOpenPartnerTab('hcp')}
                  className="inline-block py-0.5 transition-colors hover:text-white"
                >
                  Doctors &amp; Clinics
                </a>
              </li>
              <li>
                <a
                  href="#partner-hub"
                  onClick={() => onOpenPartnerTab('distributor')}
                  className="inline-block py-0.5 transition-colors hover:text-white"
                >
                  Distributors &amp; Franchise
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenB2bDrawer}
                  className="py-0.5 text-left transition-colors hover:text-white"
                >
                  B2B Quote Desk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="py-0.5 text-left text-[#7DD3C0] transition-colors hover:text-white"
                >
                  Admin Console
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Clinical Briefs Newsletter */}
          <div className="col-span-2 sm:col-span-1">
            <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#D9B36C] uppercase">
              Clinical Briefs
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9BB7B1]">
              Receive monthly assay dossiers, WHO-GMP stability releases, and wholesale catalogue updates.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4">
              <label htmlFor="newsletter-email" className="sr-only">
                Clinical Briefs email address
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus === 'error') setNewsletterStatus('idle');
                  }}
                  placeholder="clinician@hospital.org"
                  className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 text-xs text-white placeholder:text-[#86A49E] focus:border-[#7DD3C0] focus:bg-white/[0.12]"
                />
                <button
                  type="submit"
                  className="btn-glass-sheen min-h-[44px] shrink-0 rounded-xl bg-gradient-to-r from-[#0B6B63] to-[#11867C] px-4 text-xs font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  Join
                </button>
              </div>
              {newsletterStatus === 'error' && (
                <p role="alert" className="mt-2 text-[11px] text-amber-300">
                  Enter a valid email address.
                </p>
              )}
              {newsletterStatus === 'subscribed' && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#7DD3C0]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Subscribed to Clinical Briefs.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Architectural Signature & Back-to-Top */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#14B8A6]/40 bg-[#14B8A6]/15 font-mono text-[10px] font-bold text-[#7DD3C0]">
                N
              </span>
              <span className="font-sans text-xs font-semibold tracking-[0.22em] text-white uppercase">
                NUTRONIS
              </span>
              <span className="text-xs text-[#8DA8A2]">
                © {new Date().getFullYear()} {siteSettings.companyLegalName}
              </span>
            </div>
            <div className="font-mono text-[11px] text-[#8DA8A2]">
              CIN {siteSettings.cinNumber} · WHO-GMP · ISO 9001:2015 · Agartala, India
            </div>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 text-xs font-medium text-[#DCECE8] transition-all hover:border-[#7DD3C0]/45 hover:bg-white/[0.1] hover:text-white active:scale-95"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#7DD3C0]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
