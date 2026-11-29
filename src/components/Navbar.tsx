import React, { useEffect, useState } from 'react';
import { TramaLogo } from './TramaLogo';

interface NavbarProps {
  onAction: (action: string) => void;
}

const NAV_ITEMS = [
  { label: 'Conectar', href: '#conectar' },
  { label: 'Entender', href: '#entender' },
  { label: 'Proteger', href: '#proteger' },
  { label: 'Crescer', href: '#crescer' },
  { label: 'Planos', href: '#planos' },
];

export const Navbar: React.FC<NavbarProps> = ({ onAction }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050705]/78 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-white focus:outline-none"
        >
          <TramaLogo className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
          <span className="text-[16px] font-semibold tracking-tight text-white">
            Trama
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#9aa499] transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onAction('Entrar')}
            className="rounded-lg px-3.5 py-1.5 text-[13.5px] font-medium text-[#cbd3ca] transition-colors hover:text-white cursor-pointer"
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => onAction('Começar grátis')}
            className="btn-lime rounded-lg px-4 py-1.5 text-[13.5px] font-semibold cursor-pointer"
          >
            Começar
          </button>
        </div>
      </div>
    </header>
  );
};
