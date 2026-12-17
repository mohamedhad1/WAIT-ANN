import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Cpu, Radio, Activity } from 'lucide-react';
import { SceneShell, TechnicalSvgFallback } from '../components/three/SceneShell';
import { IndustrialMotor3D } from '../components/three/IndustrialMotor3D';
import { useReducedMotionPref } from '../hooks/usePresentation';

interface Section01HeroProps {
  onExplore: () => void;
}

export function Section01Hero({ onExplore }: Section01HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#FFFFFF] pt-20 pb-14 bg-tech-grid"
    >
      {/* Subtle studio atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-radial-studio" />

      {/* Animated circuit trace overlay in Electric Blue & Electric Orange */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 0 220 H 260 L 320 280 H 540"
          fill="none"
          stroke="rgba(22,119,255,0.28)"
          strokeWidth="1.5"
          className="animate-flow-line"
        />
        <path
          d="M 1440 670 H 1160 L 1100 610 H 860"
          fill="none"
          stroke="rgba(255,138,0,0.34)"
          strokeWidth="1.5"
          className="animate-flow-line"
        />
        <circle cx="540" cy="280" r="3.5" fill="#1677FF" />
        <circle cx="860" cy="610" r="3.5" fill="#FF8A00" />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Typography & Identity */}
        <div className="lg:col-span-6">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#E9EDF2] bg-[#F7F8FA] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#20252B] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#D7F000] ring-1 ring-[#20252B]/25" />
            Section 01 · Engineering Concept
          </div>

          <h1 className="hero-reveal mt-6 font-display text-5xl font-bold tracking-tight text-[#20252B] sm:text-7xl lg:text-[5.25rem] lg:leading-[0.96]">
            WATT <span className="text-[#1677FF]">DNA</span>
          </h1>

          <p className="hero-reveal mt-4 font-display text-xl font-semibold text-[#20252B] sm:text-2xl">
            Intelligent Energy &amp; Machine Monitoring
          </p>

          <p className="hero-reveal mt-5 max-w-xl border-l-4 border-[#FF8A00] pl-4 text-base font-medium text-[#52606D] sm:text-lg">
            “Giving every machine its own energy fingerprint.”
          </p>

          {/* Compact Key Technical Pillars */}
          <div className="hero-reveal mt-8 grid grid-cols-3 gap-3 max-w-lg">
            <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3.5">
              <Activity className="h-4 w-4 text-[#FF8A00]" />
              <div className="mt-2 font-mono text-[10px] font-semibold text-[#52606D]">SENSING</div>
              <div className="text-xs font-semibold text-[#20252B]">Power · Vib · Temp · RPM</div>
            </div>
            <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3.5">
              <Radio className="h-4 w-4 text-[#1677FF]" />
              <div className="mt-2 font-mono text-[10px] font-semibold text-[#52606D]">EDGE NODE</div>
              <div className="text-xs font-semibold text-[#20252B]">ESP32 + Wi-Fi</div>
            </div>
            <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3.5">
              <Cpu className="h-4 w-4 text-[#E53935]" />
              <div className="mt-2 font-mono text-[10px] font-semibold text-[#52606D]">INTELLIGENCE</div>
              <div className="text-xs font-semibold text-[#20252B]">Isolation Forest AI</div>
            </div>
          </div>

          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-3 rounded-full bg-[#20252B] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-[#1677FF]"
            >
              <span>Explore the System</span>
              <ArrowDown className="h-4 w-4 text-[#FF8A00] transition-transform group-hover:translate-y-0.5 group-hover:text-white" />
            </button>
            <span className="font-mono text-[11px] text-[#52606D]">
              Drag 3D motor to inspect · Keys 1–9 to navigate
            </span>
          </div>
        </div>

        {/* Right 3D Interactive Dark Motor on Bright Studio Stage */}
        <div className="relative h-[380px] rounded-3xl border border-[#E9EDF2] bg-[#F7F8FA] sm:h-[460px] lg:col-span-6 lg:h-[560px] overflow-hidden shadow-sm">
          <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg border border-[#E9EDF2] bg-white/90 px-3 py-1.5 backdrop-blur-sm shadow-xs">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-[#1677FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
              3D DIGITAL TWIN CONCEPT
            </div>
            <div className="font-mono text-[10px] text-[#52606D]">
              Stator · Rotor Shaft · Energy Field
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-lg border border-[#E9EDF2] bg-white/90 px-3 py-1.5 font-mono text-[10px] font-medium text-[#52606D] backdrop-blur-sm">
            Interactive WebGL · Drag to orbit
          </div>

          <SceneShell
            cameraPosition={[3.9, 1.9, 4.3]}
            fov={38}
            fallback={
              <TechnicalSvgFallback
                title="3D Industrial Electric Motor"
                subtitle="Interactive WebGL view (SVG schematic fallback active)"
              />
            }
          >
            <IndustrialMotor3D reducedMotion={reducedMotion} />
          </SceneShell>
        </div>
      </div>
    </section>
  );
}
