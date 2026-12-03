import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';

interface FooterProps {
  onNavigate?: (hash: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback handled silently if clipboard API is unavailable
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('#topo');
    }
  };

  return (
    <footer id="contato" className="bg-[#0B0C0E] pt-20 pb-12 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div
          data-reveal="clip"
          className="grid grid-cols-1 gap-10 border-b border-white/[0.09] pb-16 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-[#E8A317]">
              03 // CONTATO — {profile.contact.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#F2F2F0] sm:text-6xl md:text-7xl">
              {profile.contact.heading}
            </h2>
            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-[#9BA1AB]">
              {profile.contact.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href={`mailto:${profile.socials.email}`}
              className="group inline-flex items-center gap-3 bg-[#E8A317] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0C0E] transition-colors duration-200 hover:bg-[#F2F2F0]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.contact.ctaLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 border border-white/12 px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.04em] text-[#B8BDC6] transition-colors hover:border-[#E8A317] hover:text-[#F2F2F0]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#E8A317]" aria-hidden="true" />
                  <span>E-mail copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8A8F98]" aria-hidden="true" />
                  <span>{profile.socials.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct channels strip */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-b border-white/[0.09] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-5 sm:px-5 first:sm:pl-0"
          >
            <div>
              <span className="block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                GitHub
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-[#F2F2F0] transition-colors group-hover:text-[#E8A317]">
                @fau-33
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8A317]" />
          </a>

          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-5 sm:px-5"
          >
            <div>
              <span className="block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                LinkedIn
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-[#F2F2F0] transition-colors group-hover:text-[#E8A317]">
                /in/flavio-felix
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8A317]" />
          </a>

          <a
            href={profile.socials.whatsapp.url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-5 sm:px-5"
          >
            <div>
              <span className="block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                WhatsApp
              </span>
              <span className="mt-1 flex items-center gap-2 font-display text-lg font-bold text-[#F2F2F0] transition-colors group-hover:text-[#E8A317]">
                <Phone className="h-3.5 w-3.5 text-[#8A8F98]" aria-hidden="true" />
                {profile.socials.whatsapp.display}
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8A317]" />
          </a>

          <a
            href={profile.cvUrl}
            download="Curriculo_Flavio_Felix.pdf"
            className="group flex items-center justify-between py-5 sm:px-5 last:lg:pr-0"
          >
            <div>
              <span className="block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#8A8F98]">
                Documento
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-[#F2F2F0] transition-colors group-hover:text-[#E8A317]">
                Baixar CV (PDF)
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8A317]" />
          </a>
        </div>

        {/* Bottom colophon */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#8A8F98] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name} — Todos os direitos reservados</p>
          <a
            href="#topo"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 text-[#8A8F98] transition-colors hover:text-[#F2F2F0]"
          >
            <span>Topo</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
