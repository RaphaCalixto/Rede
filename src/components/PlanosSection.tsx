import React, { useRef, useState } from 'react';
import { ArrowRight, Check, Lock, ShieldCheck, Clock3 } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { PRICING_PLANS } from '../data/tramaData';

interface PlanosSectionProps {
  sectionRef: (el: HTMLElement | null) => void;
  onAction: (action: string) => void;
}

export const PlanosSection: React.FC<PlanosSectionProps> = ({ sectionRef, onAction }) => {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [annual, setAnnual] = useState(false);

  useGSAP(
    () => {
      gsap.from('.planos-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: scopeRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: scopeRef }
  );

  return (
    <section
      id="planos"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Billing Toggle */}
        <div className="planos-reveal flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#0c100c]/90 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                !annual ? 'bg-white text-[#070a05] shadow-sm' : 'text-[#9aa599] hover:text-white'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                annual ? 'bg-white text-[#070a05] shadow-sm' : 'text-[#9aa599] hover:text-white'
              }`}
            >
              <span>Anual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  annual
                    ? 'bg-[#0b1707] text-[#b8f947]'
                    : 'bg-[#b8f947]/15 text-[#c5fa5b]'
                }`}
              >
                economize 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const period = annual ? plan.annualPeriod : plan.monthlyPeriod;

            return (
              <div
                key={plan.id}
                className={`planos-reveal flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  plan.featured ? 'trama-glass-featured' : 'trama-glass'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                    {plan.badge && (
                      <span className="rounded-full border border-[#b8f947]/35 bg-[#b8f947]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#c5fa5b]">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#8d988c]">{plan.subtitle}</p>

                  <div className="mt-7">
                    <div className="font-mono-tabular text-4xl font-semibold tracking-tight text-white">
                      {price}
                    </div>
                    <div className="mt-1.5 text-xs text-[#838e82]">{period}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAction(`${plan.name} — ${plan.cta}`)}
                    className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                      plan.featured ? 'btn-lime' : 'btn-ghost-dark'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <ul className="mt-7 space-y-3 border-t border-white/[0.07] pt-6 text-[13px] text-[#cfd7ce]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7fe65b]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="planos-reveal mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.06] pt-8 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Lock className="h-3.5 w-3.5 text-[#b8f947]" />
              Criptografado
            </div>
            <div className="mt-1 text-xs text-[#7f8b7e]">Armazenado e em trânsito</div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Clock3 className="h-3.5 w-3.5 text-[#b8f947]" />
              14 dias de teste
            </div>
            <div className="mt-1 text-xs text-[#7f8b7e]">Em todo plano pago</div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#b8f947]" />
              Cancele quando quiser
            </div>
            <div className="mt-1 text-xs text-[#7f8b7e]">Sem fidelidade, sem taxas</div>
          </div>
        </div>
      </div>
    </section>
  );
};
