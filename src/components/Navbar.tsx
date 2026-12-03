import { useState } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

interface NavbarProps {
  onNavigate?: (hash: string) => void;
}

const navItems = [
  { href: '#projetos', label: '01 // PROJETOS' },
  { href: '#sobre', label: '02 // SOBRE' },
  { href: '#contato', label: '03 // CONTATO' },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.09] bg-[#0B0C0E]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10">
        <a
          href="#topo"
          onClick={(e) => handleLinkClick(e, '#topo')}
          className="group flex items-center gap-3"
          aria-label={profile.name}
        >
          <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#F2F2F0] transition-colors group-hover:text-[#E8A317]">
            {profile.monogram}
          </span>
          <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
          <span className="hidden font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#8A8F98] sm:inline-block">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="group relative py-1 font-mono text-[0.74rem] uppercase tracking-[0.12em] text-[#8A8F98] transition-colors duration-200 hover:text-[#F2F2F0]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E8A317] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.cvUrl}
            download="Curriculo_Flavio_Felix.pdf"
            className="inline-flex items-center gap-2 border border-white/15 bg-[#121418] px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#F2F2F0] transition-colors duration-200 hover:border-[#E8A317] hover:text-[#E8A317]"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Baixar CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-[#F2F2F0] transition-colors hover:border-[#E8A317] hover:text-[#E8A317] md:hidden"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.09] bg-[#0B0C0E] px-6 py-5 md:hidden">
          <nav className="flex flex-col divide-y divide-white/[0.07]" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[#8A8F98] transition-colors hover:text-[#F2F2F0]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
