import React, { useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ActivityLogEntry, PROTEGER_ACTIVITY, PROTEGER_RULES } from '../data/tramaData';

interface ProtegerSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
}

const TEAMS = ['Financeiro', 'Vendas', 'Produto', 'Todos'] as const;

export const ProtegerSection: React.FC<ProtegerSectionProps> = ({ sectionRef }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [selectedTeam, setSelectedTeam] = useState<(typeof TEAMS)[number]>('Financeiro');
  const [teamOpen, setTeamOpen] = useState(false);
  const [ruleStates, setRuleStates] = useState<Record<string, boolean>>({
    pii: true,
    'br-region': true,
    'share-rev': false,
  });
  const [logs, setLogs] = useState<ActivityLogEntry[]>(PROTEGER_ACTIVITY);

  const logCounterRef = useRef(100);

  const visibleRules = useMemo(() => {
    if (selectedTeam === 'Todos' || selectedTeam === 'Financeiro') return PROTEGER_RULES;
    return PROTEGER_RULES.filter((r) => r.area === selectedTeam || r.id === 'pii');
  }, [selectedTeam]);

  const toggleRule = (ruleId: string, title: string) => {
    const nextVal = !ruleStates[ruleId];
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    logCounterRef.current += 1;
    const uniqueId = `log-${logCounterRef.current}-${Date.now()}`;

    setRuleStates((prev) => ({ ...prev, [ruleId]: nextVal }));
    setLogs((curr) => [
      {
        id: uniqueId,
        initials: 'MF',
        actor: 'Marina F.',
        action: nextVal ? 'ativou' : 'pausou',
        target: title.toLowerCase(),
        status: 'Permitido',
        time: `${hh}:${mm}`,
      },
      ...curr.slice(0, 2),
    ]);
  };

  useGSAP(
    () => {
      gsap.from('.proteger-reveal', {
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
      id="proteger"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 py-28 sm:py-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left column: Copy + Regras card */}
        <div className="lg:col-span-6">
          <div className="proteger-reveal text-xs font-semibold tracking-wide text-[#b8f947]">
            Proteger
          </div>
          <h2 className="proteger-reveal mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            Privada por{' '}
            <span className="font-serif-italic lime-glow-text text-[1.08em] font-normal">
              padrão.
            </span>
          </h2>
          <p className="proteger-reveal mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#9aa599]">
            Cada conexão herda as suas permissões. Campos sensíveis ficam ocultos, toda consulta é
            registrada e nada sai da região.
          </p>

          {/* 3 Micro-pillars */}
          <div className="proteger-reveal mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-[#dde4dc]">
            <div>Campos protegidos</div>
            <div>Toda consulta registrada</div>
            <div>Trava de região</div>
          </div>

          {/* Interactive Regras Card */}
          <div className="proteger-reveal trama-glass mt-7 overflow-hidden rounded-2xl p-4 sm:p-5">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#c5fa5b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f947] animate-pulse-dot" />
                  Nova
                </span>
                <span className="text-white/20">|</span>
                <span className="font-semibold text-white">Regras</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTeamOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-[#d6ded4] transition-colors hover:border-white/20 cursor-pointer"
                  >
                    <span>{selectedTeam}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-[#7f8b7e]" />
                  </button>
                  {teamOpen && (
                    <div className="absolute right-0 z-20 mt-1.5 w-32 rounded-xl border border-white/10 bg-[#0d120d] p-1 shadow-xl">
                      {TEAMS.map((team) => (
                        <button
                          key={team}
                          type="button"
                          onClick={() => {
                            setSelectedTeam(team);
                            setTeamOpen(false);
                          }}
                          className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                            selectedTeam === team
                              ? 'bg-[#b8f947]/15 text-[#c5fa5b]'
                              : 'text-[#b7c1b6] hover:bg-white/5'
                          }`}
                        >
                          {team}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Avatar initials */}
                <div className="flex -space-x-1.5">
                  {['MF', 'AR', 'JL'].map((initials) => (
                    <span
                      key={initials}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-[#0b0f0b] bg-[#1b231b] text-[9.5px] font-semibold text-[#c5d0c4]"
                    >
                      {initials}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rule switches */}
            <div className="mt-3.5 divide-y divide-white/[0.06]">
              {visibleRules.map((rule) => {
                const enabled = Boolean(ruleStates[rule.id]);
                return (
                  <div
                    key={rule.id}
                    className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                  >
                    <div>
                      <div className="text-[13px] font-medium text-white">{rule.title}</div>
                      <div className="mt-0.5 text-[11.5px] text-[#838e82]">{rule.description}</div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={rule.title}
                      onClick={() => toggleRule(rule.id, rule.title)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 cursor-pointer ${
                        enabled
                          ? 'border-[#b8f947]/50 bg-[#b8f947]'
                          : 'border-white/12 bg-white/[0.08]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full transition-transform duration-200 ${
                          enabled
                            ? 'translate-x-6 bg-[#070a05]'
                            : 'translate-x-1 bg-[#a6b1a5]'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Activity Log */}
            <div className="mt-4 border-t border-white/[0.07] pt-3.5">
              <div className="mb-2.5 flex items-center justify-between text-[11px] text-[#7f8b7e]">
                <span className="font-medium text-[#a7b2a6]">Atividade</span>
                <span>Últimas 24 horas</span>
              </div>

              <div className="space-y-2">
                {logs.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.025] px-2.5 py-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-[10px] font-semibold text-[#d2dad1]">
                        {entry.initials}
                      </span>
                      <p className="truncate text-[#cfd6ce]">
                        <span className="font-medium text-white">{entry.actor}</span>{' '}
                        <span className="text-[#879386]">{entry.action}</span>{' '}
                        <span className="font-mono-tabular text-[11px] text-[#e1e8e0]">
                          {entry.target}
                        </span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10.5px] font-medium ${
                          entry.status === 'Bloqueado'
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'bg-[#4ade80]/12 text-[#75eb9d]'
                        }`}
                      >
                        {entry.status}
                      </span>
                      <span className="font-mono-tabular text-[10.5px] text-[#758174]">
                        {entry.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column reserved for 3D Escudo/Atom particle core */}
        <div className="hidden min-h-[440px] lg:col-span-6 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
};
