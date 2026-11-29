import React, { useRef, useState } from 'react';
import {
  BarChart3,
  Calendar,
  ClipboardList,
  Code2,
  CreditCard,
  Database,
  FileText,
  Folder,
  Headphones,
  Landmark,
  Mail,
  Megaphone,
  MessageSquare,
  Table2,
  Users,
  Webhook,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/tramaData';

interface CrescerSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  users: Users,
  table: Table2,
  'file-text': FileText,
  landmark: Landmark,
  headphones: Headphones,
  'bar-chart': BarChart3,
  code: Code2,
  database: Database,
  calendar: Calendar,
  mail: Mail,
  folder: Folder,
  webhook: Webhook,
  'message-square': MessageSquare,
  'clipboard-list': ClipboardList,
  megaphone: Megaphone,
  'credit-card': CreditCard,
};

interface OdometerNumberProps {
  target: number;
  decimals: number;
  suffix: string;
  triggered: boolean;
}

const OdometerNumber: React.FC<OdometerNumberProps> = ({
  target,
  decimals,
  suffix,
  triggered,
}) => {
  const numRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const [display, setDisplay] = useState(
    target.toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );

  useGSAP(
    () => {
      if (!triggered || hasAnimated.current) return;
      hasAnimated.current = true;
      const obj = { val: target * 0.45 };
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setDisplay(
            obj.val.toLocaleString('pt-BR', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })
          );
        },
      });
    },
    { dependencies: [triggered] }
  );

  return (
    <span ref={numRef} className="font-mono-tabular">
      {display}
      {suffix}
    </span>
  );
};

export const CrescerSection: React.FC<CrescerSectionProps> = ({ sectionRef }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsTriggered, setStatsTriggered] = useState(false);

  useGSAP(
    () => {
      gsap.from('.crescer-reveal', {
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

      gsap.from('.crescer-stat-card', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 84%',
          once: true,
          onEnter: () => setStatsTriggered(true),
        },
      });
    },
    { scope: scopeRef }
  );

  return (
    <section
      id="crescer"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 py-28 sm:py-36"
    >
      {/* Top 2-col split with 3D Globo on right */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="crescer-reveal text-xs font-semibold tracking-wide text-[#b8f947]">
            Crescer
          </div>
          <h2 className="crescer-reveal mt-3 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            Uma rede.
            <br />
            <span className="font-serif-italic lime-glow-text text-[1.08em] font-normal">
              Todas as equipes.
            </span>
          </h2>
          <p className="crescer-reveal mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#9aa599]">
            Do painel de uma pessoa à empresa inteira. A Trama se espalha por regiões e equipes e
            mantém cada conexão viva.
          </p>

          <div className="crescer-reveal mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-[#dde4dc]">
            <div>Cada região</div>
            <div>Toda equipe</div>
            <div>Sempre ativa</div>
          </div>
        </div>

        <div className="hidden min-h-[380px] lg:col-span-6 lg:block" aria-hidden="true" />
      </div>

      {/* Full-width 3 KPI Stat Cards */}
      <div ref={statsRef} className="mx-auto mt-14 max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="crescer-stat-card trama-glass rounded-2xl p-6">
            <div className="text-xs font-medium text-[#8d988c]">Eventos por dia</div>
            <div className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-[44px]">
              <OdometerNumber target={2.4} decimals={1} suffix="B" triggered={statsTriggered} />
            </div>
            <div className="mt-3 text-xs text-[#7f8b7e]">Pico de 41,2 mil por segundo</div>
          </div>

          <div className="crescer-stat-card trama-glass rounded-2xl p-6">
            <div className="text-xs font-medium text-[#8d988c]">Integrações</div>
            <div className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-[44px]">
              <OdometerNumber target={180} decimals={0} suffix="+" triggered={statsTriggered} />
            </div>
            <div className="mt-3 text-xs text-[#7f8b7e]">12 novas neste mês</div>
          </div>

          <div className="crescer-stat-card trama-glass rounded-2xl p-6">
            <div className="text-xs font-medium text-[#8d988c]">Disponibilidade, 90 dias</div>
            <div className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-[44px]">
              <OdometerNumber target={99.99} decimals={2} suffix="%" triggered={statsTriggered} />
            </div>
            <div className="mt-3 text-xs text-[#7f8b7e]">Um incidente leve</div>
          </div>
        </div>
      </div>

      {/* Dual-Row Infinite Marquee */}
      <div
        className="marquee-wrapper mx-auto mt-10 max-w-6xl space-y-3 overflow-hidden px-5 sm:px-8"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="animate-marquee-left gap-3">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => {
            const Icon = ICON_MAP[item.icon] ?? Database;
            return (
              <div
                key={`r1-${idx}`}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0c100c]/85 px-4 py-2.5 text-xs font-medium text-[#dce3db] backdrop-blur-md transition-colors hover:border-[#b8f947]/30 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-[#9eb595]" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="animate-marquee-right gap-3">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => {
            const Icon = ICON_MAP[item.icon] ?? Database;
            return (
              <div
                key={`r2-${idx}`}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0c100c]/85 px-4 py-2.5 text-xs font-medium text-[#dce3db] backdrop-blur-md transition-colors hover:border-[#b8f947]/30 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-[#9eb595]" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
