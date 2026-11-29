import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CONECTAR_SOURCES } from '../data/tramaData';

interface ConectarSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
}

const TIMEFRAMES = ['30s', '1m', '5m'] as const;
type Timeframe = (typeof TIMEFRAMES)[number];

export const ConectarSection: React.FC<ConectarSectionProps> = ({ sectionRef }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [timeframe, setTimeframe] = useState<Timeframe>('1m');
  const [eventsToday, setEventsToday] = useState(1284906130);
  const [selectedSource, setSelectedSource] = useState<string>('produto');

  useEffect(() => {
    const id = setInterval(() => {
      setEventsToday((prev) => prev + Math.floor(Math.random() * 48) + 19);
    }, 1100);
    return () => clearInterval(id);
  }, []);

  const flowPerMin = useMemo(() => {
    if (timeframe === '30s') return 1942;
    if (timeframe === '5m') return 1814;
    return 1889;
  }, [timeframe]);

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CONECTAR_SOURCES;
    return CONECTAR_SOURCES.filter(
      (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );
  }, [query]);

  useGSAP(
    () => {
      gsap.from('.conectar-reveal', {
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
      id="conectar"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 py-28 sm:py-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left column: Copy + Fontes Card */}
        <div className="lg:col-span-6">
          <div className="conectar-reveal text-xs font-semibold tracking-wide text-[#b8f947]">
            Conectar
          </div>
          <h2 className="conectar-reveal mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            Conecte uma vez.
            <br />
            <span className="font-serif-italic lime-glow-text mr-2.5 text-[1.08em] font-normal">
              Cresce
            </span>
            <span>dali em diante.</span>
          </h2>
          <p className="conectar-reveal mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#9aa599]">
            Aponte a Trama para uma fonte e ela mapeia sozinha as tabelas, os campos e as ligações
            entre eles. Novas colunas, novas fontes, novas equipes: a rede continua crescendo, sem
            reconstruir nada.
          </p>

          {/* 3 Micro-pillars */}
          <div className="conectar-reveal mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-[#dde4dc]">
            <div>Mapeia sozinha</div>
            <div>No ar em minutos</div>
            <div>Não para de crescer</div>
          </div>

          {/* Interactive Fontes Card */}
          <div className="conectar-reveal trama-glass mt-7 overflow-hidden rounded-2xl p-4 sm:p-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.07] pb-3.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#c5fa5b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f947] animate-pulse-dot" />
                  Nova
                </span>
                <span className="text-white/20">|</span>
                <span className="font-semibold text-white">Fontes</span>
              </div>

              <div className="flex items-center gap-2">
                <label className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#758074]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar"
                    aria-label="Buscar fonte"
                    className="h-7 w-28 rounded-lg border border-white/[0.08] bg-white/[0.03] pr-2.5 pl-7 text-xs text-white placeholder-[#758074] outline-none transition-colors focus:border-[#b8f947]/40 sm:w-36"
                  />
                </label>

                <div className="flex items-center rounded-lg border border-white/[0.08] bg-white/[0.025] p-0.5">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                        timeframe === tf
                          ? 'bg-white/12 text-white'
                          : 'text-[#818d80] hover:text-white'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Big Metric */}
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div>
                <div className="text-[11px] font-medium text-[#849083]">Eventos hoje</div>
                <div className="font-mono-tabular mt-1 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                  {eventsToday.toLocaleString('pt-BR')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-[#849083]">Fluxo</div>
                <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#c5fa5b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f947] animate-pulse-dot" />
                  <span className="font-mono-tabular">{flowPerMin.toLocaleString('pt-BR')}</span>
                  <span className="text-[#9aa599]">por min</span>
                </div>
              </div>
            </div>

            {/* Sources Table */}
            <div className="mt-3">
              <div className="grid grid-cols-12 px-2 pb-2 text-[10.5px] font-medium text-[#6f7b6e]">
                <div className="col-span-4">Fonte</div>
                <div className="col-span-3">Status</div>
                <div className="col-span-3 text-right">Linhas</div>
                <div className="col-span-2 text-right">Última</div>
              </div>

              <div className="space-y-1">
                {filteredSources.map((src) => {
                  const isActive = selectedSource === src.id;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => setSelectedSource(src.id)}
                      className={`grid w-full grid-cols-12 items-center rounded-lg px-2 py-2 text-left text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/[0.06] text-white'
                          : 'text-[#cfd6ce] hover:bg-white/[0.035]'
                      }`}
                    >
                      <div className="col-span-4 flex items-center gap-2 font-medium">
                        <span
                          className={`h-2 w-2 rounded-sm ${
                            src.status === 'Sincronizando' ? 'bg-[#b8f947]' : 'bg-[#4ade80]'
                          }`}
                        />
                        <span className="truncate">{src.name}</span>
                      </div>

                      <div className="col-span-3">
                        {src.status === 'Sincronizando' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#b8f947]/12 px-2 py-0.5 text-[10.5px] font-medium text-[#c5fa5b]">
                            <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                            Sincronizando
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#4ade80]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#75eb9d]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                            Saudável
                          </span>
                        )}
                      </div>

                      <div className="col-span-3 text-right font-mono-tabular text-[11.5px] text-[#dce2db]">
                        {src.rows.toLocaleString('pt-BR')}
                      </div>

                      <div className="col-span-2 text-right text-[11px] text-[#7f8b7e]">
                        {src.lastSync}
                      </div>
                    </button>
                  );
                })}
                {filteredSources.length === 0 && (
                  <div className="py-5 text-center text-xs text-[#7b877a]">
                    Nenhuma fonte encontrada para "{query}".
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right column reserved for 3D Núcleo sphere & orbiting tiles */}
        <div className="hidden min-h-[440px] lg:col-span-6 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
};
