import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { TramaLogo } from './TramaLogo';

interface FooterProps {
  onAction: (action: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onAction }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    onAction('Inscrição na newsletter confirmada');
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#050705]/80 pt-16 pb-8 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5 text-white">
              <TramaLogo className="h-6 w-6" />
              <span className="text-[16px] font-semibold tracking-tight">Trama</span>
            </a>

            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#8d988c]">
              A camada que conecta os dados da sua empresa.
            </p>

            <div className="mt-8">
              <div className="text-xs font-medium text-[#cfd7ce]">Novidades, uma vez por mês</div>

              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#b8f947]/30 bg-[#b8f947]/10 px-4 py-2.5 text-xs font-medium text-[#c5fa5b]">
                  <Check className="h-4 w-4" />
                  Você está na lista para o próximo resumo mensal.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-3 flex max-w-sm items-center gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@empresa.com"
                    aria-label="Seu e-mail corporativo"
                    className="h-10 flex-1 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs text-white placeholder-[#6f7b6e] outline-none transition-colors focus:border-[#b8f947]/45"
                  />
                  <button
                    type="submit"
                    className="btn-lime h-10 shrink-0 rounded-xl px-4 text-xs font-semibold cursor-pointer"
                  >
                    Assinar
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            <div>
              <h4 className="text-xs font-semibold text-white">Produto</h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#849083]">
                <li>
                  <a href="#conectar" className="transition-colors hover:text-white">
                    Conectar
                  </a>
                </li>
                <li>
                  <a href="#entender" className="transition-colors hover:text-white">
                    Entender
                  </a>
                </li>
                <li>
                  <a href="#proteger" className="transition-colors hover:text-white">
                    Proteger
                  </a>
                </li>
                <li>
                  <a href="#planos" className="transition-colors hover:text-white">
                    Planos
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onAction('Novidades')}
                    className="transition-colors hover:text-white cursor-pointer"
                  >
                    Novidades
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">Desenvolvimento</h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#849083]">
                {['Documentos', 'API', 'Integrações', 'Status'].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onAction(label)}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">Empresa</h4>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#849083]">
                {['Sobre', 'Carreiras', 'Segurança', 'Contato'].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onAction(label)}
                      className="transition-colors hover:text-white cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Watermark */}
        <div
          className="mt-16 select-none overflow-hidden text-center font-semibold tracking-[0.04em] text-white/[0.045]"
          style={{ fontSize: 'clamp(4.5rem, 19vw, 15.5rem)', lineHeight: 0.88 }}
          aria-hidden="true"
        >
          TRAMA
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-5 text-[11px] text-[#667265] sm:flex-row sm:items-center">
          <span>© 2026 Trama. A Trama não é um produto real.</span>
          <span>Todos os números e planos são ilustrativos.</span>
        </div>
      </div>
    </footer>
  );
};
