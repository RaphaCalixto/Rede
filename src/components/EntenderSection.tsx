import React, { useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ENTENDER_DISCOVERIES } from '../data/tramaData';

interface EntenderSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
}

const PERIOD_LABELS: Record<'7d' | '24h' | '30d', string> = {
  '7d': 'Últimos 7 dias',
  '24h': 'Últimas 24h',
  '30d': 'Últimos 30 dias',
};

export const EntenderSection: React.FC<EntenderSectionProps> = ({ sectionRef }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'all' | 'risks'>('all');
  const [period, setPeriod] = useState<'7d' | '24h' | '30d'>('7d');
  const [showPeriodMenu, setShowPeriodMenu] = useState(false);
  const [expandedId, setExpandedId] = useState<string>('fila-zero');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const items = useMemo(() => {
    return ENTENDER_DISCOVERIES.filter((item) => {
      if (tab === 'risks' && !item.isRisk) return false;
      if (period === '24h' && item.period === '30d') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.source.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q)
        );
      }
      return true;
    }).slice(0, 4);
  }, [tab, period, searchQuery]);

  useGSAP(
    () => {
      gsap.from('.entender-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: scopeRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: scopeRef }
  );

  return (
    <section
      id="entender"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 py-28 sm:py-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left column reserved for 3D Terreno particle mesh */}
        <div className="hidden min-h-[440px] lg:col-span-6 lg:block" aria-hidden="true" />

        {/* Right column: Copy + Descobertas Feed */}
        <div className="lg:col-span-6">
          <div className="entender-reveal text-xs font-semibold tracking-wide text-[#b8f947]">
            Entender
          </div>
          <h2 className="entender-reveal mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            A resposta,
            <br />
            <span className="font-serif-italic lime-glow-text mr-2.5 text-[1.08em] font-normal">
              antes
            </span>
            <span>da pergunta.</span>
          </h2>
          <p className="entender-reveal mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#9aa599]">
            A Trama observa cada métrica e cada mudança em conjunto. Quando algo se mexe, ela diz o
            que mudou, onde e por quê, em palavras simples.
          </p>

          {/* 3 Micro-pillars */}
          <div className="entender-reveal mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-[#dde4dc]">
            <div>Palavras simples</div>
            <div>Toda métrica</div>
            <div>Silenciosa por padrão</div>
          </div>

          {/* Interactive Descobertas Card */}
          <div className="entender-reveal trama-glass mt-7 overflow-hidden rounded-2xl p-4 sm:p-5">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#c5fa5b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f947] animate-pulse-dot" />
                  Nova
                </span>
                <span className="text-white/20">|</span>
                <span className="font-semibold text-white">Descobertas</span>
              </div>

              <div className="flex items-center gap-2">
                {searchOpen ? (
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filtrar descobertas..."
                    autoFocus
                    onBlur={() => {
                      if (!searchQuery) setSearchOpen(false);
                    }}
                    className="h-7 w-40 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-xs text-white placeholder-[#768275] outline-none focus:border-[#b8f947]/40"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Pesquisar descobertas"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#8a9689] transition-colors hover:text-white cursor-pointer"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter tabs & Period dropdown */}
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('all')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'all'
                      ? 'bg-white/10 text-white'
                      : 'text-[#879386] hover:text-white'
                  }`}
                >
                  Todas
                  <span className="font-mono-tabular rounded bg-white/10 px-1.5 py-0.2 text-[10px] text-[#cfd6ce]">
                    18
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('risks')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'risks'
                      ? 'bg-amber-400/15 text-amber-200'
                      : 'text-[#879386] hover:text-white'
                  }`}
                >
                  Riscos
                  <span className="font-mono-tabular rounded bg-white/10 px-1.5 py-0.2 text-[10px] text-[#cfd6ce]">
                    4
                  </span>
                </button>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowPeriodMenu((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-[#cbd3ca] transition-colors hover:border-white/20 cursor-pointer"
                >
                  <span>{PERIOD_LABELS[period]}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#7f8b7e]" />
                </button>
                {showPeriodMenu && (
                  <div className="absolute right-0 z-20 mt-1.5 w-36 rounded-xl border border-white/10 bg-[#0d120d] p-1 shadow-xl">
                    {(['7d', '24h', '30d'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPeriod(p);
                          setShowPeriodMenu(false);
                        }}
                        className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          period === p
                            ? 'bg-[#b8f947]/15 text-[#c5fa5b]'
                            : 'text-[#b7c1b6] hover:bg-white/5'
                        }`}
                      >
                        {PERIOD_LABELS[p]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Feed Items */}
            <div className="mt-3.5 space-y-2">
              {items.map((item) => {
                const isExpanded = expandedId === item.id;
                const deltaColor =
                  item.tone === 'positive'
                    ? 'text-[#75eb9d] bg-[#4ade80]/10'
                    : item.tone === 'risk'
                      ? 'text-amber-300 bg-amber-400/12'
                      : 'text-[#cfd6ce] bg-white/10';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      isExpanded
                        ? 'border-[#b8f947]/25 bg-white/[0.05]'
                        : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              item.isRisk ? 'bg-amber-400' : 'bg-[#b8f947]'
                            }`}
                          />
                          <p className="truncate text-[13px] font-medium text-white">
                            {item.title}
                          </p>
                        </div>
                        <div className="mt-1 pl-3.5 text-[11px] text-[#7f8b7e]">
                          {item.source} · {item.time}
                        </div>
                      </div>

                      <span
                        className={`font-mono-tabular shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${deltaColor}`}
                      >
                        {item.delta}
                      </span>
                    </div>

                    {isExpanded && (
                      <p className="mt-2.5 border-t border-white/[0.06] pt-2.5 pl-3.5 text-xs leading-relaxed text-[#a6b1a5]">
                        {item.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
