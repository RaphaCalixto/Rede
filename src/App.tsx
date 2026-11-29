import React, { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, X } from 'lucide-react';
import { TramaCanvas3D } from './components/TramaCanvas3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConectarSection } from './components/ConectarSection';
import { EntenderSection } from './components/EntenderSection';
import { ProtegerSection } from './components/ProtegerSection';
import { CrescerSection } from './components/CrescerSection';
import { PlanosSection } from './components/PlanosSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const App: React.FC = () => {
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const registerSection = useCallback(
    (id: string) => (el: HTMLElement | null) => {
      sectionRefs.current[id] = el;
    },
    []
  );

  const handleAction = useCallback((label: string) => {
    setToast(label);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050705] text-[#f3f6f2]">
      {/* Fixed 3D WebGL Morphing Particle Background */}
      <TramaCanvas3D sectionRefs={sectionRefs} />

      {/* Subtle Film Grain Overlay */}
      <div className="noise-overlay fixed inset-0 z-[1]" aria-hidden="true" />

      {/* Sticky Navigation */}
      <Navbar onAction={handleAction} />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection sectionRef={registerSection('hero')} onAction={handleAction} />
        <ConectarSection sectionRef={registerSection('conectar')} />
        <EntenderSection sectionRef={registerSection('entender')} />
        <ProtegerSection sectionRef={registerSection('proteger')} />
        <CrescerSection sectionRef={registerSection('crescer')} />
        <PlanosSection sectionRef={registerSection('planos')} onAction={handleAction} />
        <FinalCTASection sectionRef={registerSection('cta')} onAction={handleAction} />
      </main>

      <Footer onAction={handleAction} />

      {/* Interactive Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-[#b8f947]/30 bg-[#0d130d]/95 px-4 py-3 text-xs text-white shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b8f947]" />
          <span>
            <strong className="font-semibold text-[#d7ff82]">{toast}</strong> · demonstração
            interativa ativa.
          </span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Fechar aviso"
            className="text-[#8d988c] hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
