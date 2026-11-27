import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppLink } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const WHATSAPP_GENERAL_URL = buildWhatsAppLink(
  'Olá, Brechó Zigga! Vim pela vitrine online e gostaria de tirar uma dúvida.'
);

const NAV_LINKS = [
  { label: 'Vitrine', href: '#topo', external: false },
  { label: 'Categorias', href: '#categorias', external: false },
  { label: 'Catálogo', href: '#catalogo', external: false },
  { label: 'WhatsApp', href: WHATSAPP_GENERAL_URL, external: true },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 dark:bg-[#111412]/95 backdrop-blur-sm border-b border-black/8 dark:border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#topo"
          aria-label="ZIGGA — Ir para o início"
          className="h-9 overflow-hidden flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
        >
          <img
            src="/assets/aistudio/z_162e729f.png"
            alt="ZIGGA"
            className="w-[136px] max-w-none -mx-3 mix-blend-multiply dark:mix-blend-screen dark:contrast-125 dark:invert dark:hue-rotate-180 dark:brightness-110"
          />
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E] dark:text-[#B3BEB5]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="hover:text-[#141413] dark:hover:text-white hover:underline underline-offset-4 decoration-[#2D3E30] dark:decoration-[#9FC0A5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir sacola com ${cartCount} ${cartCount === 1 ? 'peça' : 'peças'}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-md bg-[#2D3E30] dark:bg-[#3A523E] text-white text-xs sm:text-sm font-medium hover:bg-[#1E2A20] dark:hover:bg-[#4B6850] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Sacola</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#141413] dark:text-[#F2F4F2] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden border-t border-black/8 dark:border-white/10 bg-[#F7F7F5] dark:bg-[#111412] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-base font-medium text-[#141413] dark:text-[#F2F4F2] hover:text-[#2D3E30] dark:hover:text-[#9FC0A5] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
