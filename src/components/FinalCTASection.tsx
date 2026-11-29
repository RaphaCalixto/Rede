import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface FinalCTASectionProps {
  sectionRef: (el: HTMLElement | null) => void;
  onAction: (action: string) => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ sectionRef, onAction }) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.cta-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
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
      id="cta"
      ref={(el) => {
        sectionRef(el);
        (scopeRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative z-10 flex min-h-[72vh] items-center justify-center py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div
          className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(5, 7, 5, 0.78) 0%, rgba(5, 7, 5, 0.42) 55%, transparent 80%)',
          }}
          aria-hidden="true"
        />
        <h2 className="cta-reveal text-5xl leading-[1.04] font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px]">
          Deixe{' '}
          <span className="font-serif-italic lime-glow-text text-[1.09em] font-normal">
            crescer.
          </span>
        </h2>

        <p className="cta-reveal mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-[#a8b3a7]">
          Conecte uma ferramenta hoje. A Trama mapeia, observa e começa a mostrar o que importa já
          amanhã de manhã.
        </p>

        <div className="cta-reveal mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onAction('Começar grátis')}
            className="btn-lime inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold cursor-pointer"
          >
            <span>Começar grátis</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onAction('Agendar demonstração')}
            className="btn-ghost-dark inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium cursor-pointer"
          >
            Agendar demonstração
          </button>
        </div>
      </div>
    </section>
  );
};
