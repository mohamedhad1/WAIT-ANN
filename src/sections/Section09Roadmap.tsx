import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { ROADMAP_PHASES } from '../data/presentationData';
import { useReducedMotionPref } from '../hooks/usePresentation';

gsap.registerPlugin(ScrollTrigger);

const PHASE_ACCENTS = [
  { border: 'border-[#FF8A00]', badge: 'bg-[#D7F000] text-[#20252B]', label: 'text-[#FF8A00]' },
  { border: 'border-[#1677FF]/45', badge: 'bg-[#1677FF]/10 text-[#1677FF]', label: 'text-[#1677FF]' },
  { border: 'border-[#E9EDF2]', badge: 'bg-[#E9EDF2] text-[#52606D]', label: 'text-[#1677FF]' },
  { border: 'border-[#E9EDF2]', badge: 'bg-[#E9EDF2] text-[#52606D]', label: 'text-[#FF8A00]' },
  { border: 'border-[#E53935]/35', badge: 'bg-[#E53935]/10 text-[#E53935]', label: 'text-[#E53935]' },
];

export function Section09Roadmap({ onBackToTop }: { onBackToTop: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.roadmap-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#FFFFFF] pt-24 pb-20 bg-tech-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
            Section 09 · Future Roadmap &amp; Closing
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
            From One Motor to a Smarter Industrial Environment
          </h2>
        </div>

        {/* Progressive 5-Phase Timeline */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
          {ROADMAP_PHASES.map((phase, index) => {
            const accent = PHASE_ACCENTS[index] ?? PHASE_ACCENTS[2];
            return (
              <div
                key={phase.phase}
                className={`roadmap-card flex flex-col justify-between rounded-2xl border bg-[#F7F8FA] p-5 shadow-xs ${accent.border}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-bold ${accent.label}`}>
                      {phase.phase}
                    </span>
                    <span className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${accent.badge}`}>
                      {phase.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-[#20252B] leading-snug">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#52606D]">
                    {phase.summary}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[#E9EDF2] pt-3">
                  {phase.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-1.5 text-[11px] text-[#20252B]">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#1677FF]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Final Cinematic Bright Architectural WATT DNA Finale */}
        <div className="mt-16 relative overflow-hidden rounded-3xl border border-[#E9EDF2] bg-[#F7F8FA] px-6 py-14 text-center shadow-sm sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-radial-studio" />

          {/* Animated Energy Fingerprint / DNA Waveform SVG */}
          <svg
            viewBox="0 0 600 90"
            className="relative z-10 mx-auto mb-6 h-16 w-full max-w-md"
            aria-hidden="true"
          >
            <path
              d="M 10 45 Q 60 10 110 45 T 210 45 T 310 45 T 410 45 T 510 45 T 590 45"
              fill="none"
              stroke="#1677FF"
              strokeWidth="2.4"
              className="animate-flow-line"
            />
            <path
              d="M 10 45 Q 60 80 110 45 T 210 45 T 310 45 T 410 45 T 510 45 T 590 45"
              fill="none"
              stroke="#FF8A00"
              strokeWidth="2.2"
              className="animate-flow-line"
            />
          </svg>

          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#E9EDF2] bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#20252B]">
            <span className="h-2 w-2 rounded-full bg-[#D7F000] ring-1 ring-[#20252B]/25" />
            WATT DNA · Intelligent Energy &amp; Machine Monitoring
          </div>

          <blockquote className="relative z-10 mx-auto mt-6 max-w-3xl font-display text-2xl font-bold tracking-tight text-[#20252B] sm:text-4xl lg:text-5xl">
            “Every machine has a story.
            <span className="block mt-2 text-[#1677FF]">WATT DNA learns to read it.”</span>
          </blockquote>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-2 rounded-full bg-[#20252B] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1677FF]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#FF8A00]" />
              <span>Return to Intro</span>
            </button>
            <span className="font-mono text-[11px] text-[#52606D]">
              University Engineering Presentation · Press P for Presentation Mode
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
