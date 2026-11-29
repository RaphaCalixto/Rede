import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronRight, Globe, Lock, ShieldCheck } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { HERO_STREAM_ROWS } from '../data/tramaData';
import { TramaLogo } from './TramaLogo';

interface HeroSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
  onAction: (action: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ sectionRef, onAction }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [throughput, setThroughput] = useState(1285);
  const [verifications, setVerifications] = useState(1284);
  const [revenueDelta, setRevenueDelta] = useState(32);

  useEffect(() => {
    const id = setInterval(() => {
      setThroughput((prev) => 1278 + ((prev - 1278 + Math.floor(Math.random() * 5) + 1) % 16));
      setVerifications((prev) => prev + (Math.random() > 0.45 ? 1 : 0));
    }, 1800);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        clearProps: 'transform',
      }).from(
        '.hero-bento',
        {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          clearProps: 'transform',
        },
        '-=0.35'
      );
    },
    { scope: scopeRef }
  );

  return (
    <section
      id="hero"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 flex min-h-screen flex-col justify-between pt-28 pb-16 sm:pt-32"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        {/* Announcement badge */}
        <button
          type="button"
          onClick={() => onAction('Trama 2.0')}
          className="hero-stagger group mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e140e]/80 px-3 py-1 pr-3.5 text-xs text-[#d6ded4] backdrop-blur-md transition-colors hover:border-[#b8f947]/35 cursor-pointer"
        >
          <span className="rounded-full bg-[#b8f947]/15 px-2 py-0.5 text-[11px] font-semibold text-[#c5fa5b]">
            Novo
          </span>
          <span>Trama 2.0 já está no ar</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#8f9b8d] transition-transform group-hover:translate-x-0.5" />
        </button>

        {/* Headline */}
        <h1 className="hero-stagger max-w-4xl text-5xl leading-[1.03] font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[76px]">
          Todo sinal,
          <br />
          <span className="font-serif-italic lime-glow-text mr-3 text-[1.09em] font-normal">
            enraizado
          </span>
          <span>num só lugar.</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-stagger mt-6 max-w-[540px] text-base leading-relaxed text-[#9ca79b] sm:text-[17.5px]">
          A Trama cresce dentro de cada ferramenta da sua equipe e mostra o que importa antes que
          alguém pergunte.
        </p>

        {/* CTA buttons */}
        <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onAction('Começar grátis')}
            className="btn-lime inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold cursor-pointer"
          >
            <span>Começar grátis</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="#conectar"
            className="btn-ghost-dark inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
          >
            Ver crescer
          </a>
        </div>

        {/* Trust strip */}
        <div className="hero-stagger mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-[#838e82]">
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-[#7fe65b]" />
            Sem cartão de crédito
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-[#7fe65b]" />
            14 dias de teste
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-[#7fe65b]" />
            Cancele quando quiser
          </span>
        </div>

        {/* 3 Bento Cards */}
        <div className="mt-14 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3">
          {/* Card 1: Conecte tudo */}
          <div className="hero-bento trama-glass group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-[#b8f947]/25">
            <div className="relative mb-5 h-36 w-full overflow-hidden rounded-xl border border-white/[0.05] bg-[#070a07]/85 p-3">
              {/* Flowing SVG fibers */}
              <svg
                viewBox="0 0 320 130"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                {[18, 41, 65, 89, 112].map((y, idx) => (
                  <g key={y}>
                    <path
                      d={`M 148 ${y} C 195 ${y}, 210 65, 252 65`}
                      fill="none"
                      stroke="rgba(184,249,71,0.18)"
                      strokeWidth="1.2"
                    />
                    <path
                      d={`M 148 ${y} C 195 ${y}, 210 65, 252 65`}
                      fill="none"
                      stroke="#b8f947"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                      className="animate-data-flow"
                      style={{ animationDelay: `${idx * 0.28}s` }}
                    />
                  </g>
                ))}
              </svg>

              {/* Left source pills */}
              <div className="relative z-10 flex h-full w-[58%] flex-col justify-between">
                {HERO_STREAM_ROWS.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between text-[10.5px] leading-none"
                  >
                    <span className="flex items-center gap-1.5 font-medium text-[#d8e0d6]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: row.color }}
                      />
                      {row.name}
                    </span>
                    <span className="font-mono-tabular text-[9.5px] text-[#7c877b]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>

              {/* Right Trama Hub */}
              <div className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center rounded-xl border border-[#b8f947]/25 bg-[#0e160e]/95 px-2.5 py-2 shadow-[0_0_24px_rgba(184,249,71,0.18)]">
                <TramaLogo className="h-4 w-4" />
                <span className="mt-1 text-[10px] font-semibold text-white">Trama</span>
                <span className="font-mono-tabular text-[9px] text-[#b8f947]">
                  {throughput.toLocaleString('pt-BR')}/s
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-[15.5px] font-semibold text-white">Conecte tudo</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#8d988c]">
                Todo banco, app e arquivo, tecidos numa só rede.
              </p>
            </div>
          </div>

          {/* Card 2: Veja o que mudou */}
          <div
            onMouseEnter={() => setRevenueDelta(34)}
            onMouseLeave={() => setRevenueDelta(32)}
            className="hero-bento trama-glass group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-[#b8f947]/25"
          >
            <div className="relative mb-5 flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.05] bg-[#070a07]/85 p-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono-tabular text-2xl font-semibold leading-none tracking-tight text-white transition-all duration-300">
                    +{revenueDelta}%
                  </div>
                  <div className="mt-1 text-[11px] text-[#8d988c]">Receita da semana</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#b8f947]/12 px-2 py-0.5 text-[10px] font-medium text-[#b8f947]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8f947] animate-pulse-dot" />
                  ao vivo
                </span>
              </div>

              {/* Sparkline */}
              <div className="flex flex-col justify-end">
                <svg viewBox="0 0 260 48" className="h-11 w-full overflow-visible">
                  <defs>
                    <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#b8f947" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#b8f947" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 4 40 C 32 38, 52 42, 76 34 C 102 25, 122 30, 148 22 C 176 12, 206 18, 254 6 L 254 46 L 4 46 Z"
                    fill="url(#heroSparkFill)"
                  />
                  <path
                    d="M 4 40 C 32 38, 52 42, 76 34 C 102 25, 122 30, 148 22 C 176 12, 206 18, 254 6"
                    fill="none"
                    stroke="#b8f947"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <circle cx="254" cy="6" r="3.5" fill="#d7ff82" />
                  <circle cx="254" cy="6" r="7.5" fill="#b8f947" fillOpacity="0.25" />
                </svg>
                <div className="mt-1 flex justify-between text-[9.5px] leading-none text-[#788377]">
                  <span>Seg</span>
                  <span>Dom</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[15.5px] font-semibold text-white">Veja o que mudou.</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#8d988c]">
                Cada métrica observada, cada mudança explicada.
              </p>
            </div>
          </div>

          {/* Card 3: Aja com confiança */}
          <div className="hero-bento trama-glass group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-[#b8f947]/25">
            <div className="relative mb-5 flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.05] bg-[#070a07]/85 p-3.5">
              {/* Subtle radial highlight */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 72% 45%, rgba(184,249,71,0.14), transparent 60%)',
                }}
              />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="flex flex-col gap-2">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#dde4dc]">
                    <Lock className="h-3 w-3 text-[#b8f947]" />
                    Dados protegidos
                  </div>
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#dde4dc]">
                    <ShieldCheck className="h-3 w-3 text-[#4ade80]" />
                    Auditoria ativa
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#dde4dc]">
                    <Globe className="h-3 w-3 text-[#b8f947]" />
                    Só na região
                  </div>
                  <div className="animate-float-slow flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8f947]/25 bg-[#b8f947]/10 shadow-[0_0_24px_rgba(184,249,71,0.2)]">
                    <ShieldCheck className="h-5 w-5 text-[#c5fa5b]" />
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-[10.5px] text-[#8d988c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80] animate-pulse-dot" />
                <span className="font-mono-tabular text-[#d9e4d7]">
                  {verifications.toLocaleString('pt-BR')}
                </span>
                <span>verificações hoje</span>
              </div>
            </div>

            <div>
              <h3 className="text-[15.5px] font-semibold text-white">Aja com confiança</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#8d988c]">
                As regras viajam com os dados, e toda equipe pode avançar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
