import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Flame, Gauge, Waves, Zap } from 'lucide-react';
import { PROBLEM_WARNINGS } from '../data/presentationData';
import type { WarningIndicator } from '../data/presentationData';
import { SceneShell, TechnicalSvgFallback } from '../components/three/SceneShell';
import { ProblemScene3D } from '../components/three/ProblemScene3D';
import { useReducedMotionPref } from '../hooks/usePresentation';

gsap.registerPlugin(ScrollTrigger);

const WARNING_ICONS = {
  energy: Zap,
  temperature: Flame,
  vibration: Waves,
  rpm: Gauge,
};

export function Section02Problem() {
  const [selectedId, setSelectedId] = useState<WarningIndicator['id']>('energy');
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.problem-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  const active = PROBLEM_WARNINGS.find((w) => w.id === selectedId) ?? PROBLEM_WARNINGS[0];
  const isCriticalRed = active.id === 'temperature';

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#F7F8FA] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="problem-stagger max-w-3xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A00]">
            Section 02 · The Problem
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
            Understanding the Industrial Challenge
          </h2>
          <p className="mt-4 text-base text-[#52606D] sm:text-lg">
            Industrial environments run diverse machines—each with distinct loads, operating regimes, and energy patterns. Without continuous machine-level monitoring, subtle anomalies turn into costly waste and sudden failures.
          </p>
        </div>

        {/* Main Split: Interactive 3D Multi-Machine Floor + Warning Selector */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* 3D Industrial Diorama */}
          <div className="problem-stagger relative h-[360px] overflow-hidden rounded-2xl border border-[#E9EDF2] bg-[#FFFFFF] shadow-sm sm:h-[440px] lg:col-span-7">
            {/* Active Alert HUD Overlay */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 backdrop-blur-md ${
                  isCriticalRed
                    ? 'border-[#E53935]/40 bg-[#E53935]/10 text-[#E53935]'
                    : 'border-[#FF8A00]/45 bg-[#FF8A00]/12 text-[#B45309]'
                }`}
              >
                <AlertTriangle
                  className={`h-3.5 w-3.5 animate-pulse ${
                    isCriticalRed ? 'text-[#E53935]' : 'text-[#FF8A00]'
                  }`}
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                  {active.machineName} · {active.unitTag}
                </span>
              </div>
              <div className="rounded-lg border border-[#E9EDF2] bg-[#F7F8FA]/95 px-2.5 py-1 font-mono text-[10px] text-[#52606D]">
                Illustrative Multi-Machine Scene
              </div>
            </div>

            <SceneShell
              cameraPosition={[0, 2.5, 6.2]}
              fov={40}
              fallback={
                <TechnicalSvgFallback
                  title="Multi-Machine Industrial Floor"
                  subtitle="Click warning indicators on the right to inspect failure modes"
                />
              }
            >
              <ProblemScene3D activeWarning={selectedId} reducedMotion={reducedMotion} />
            </SceneShell>

            {/* Bottom Legend */}
            <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex justify-between font-mono text-[10px] font-medium text-[#52606D]">
              <span>M-01 · Drive Motor</span>
              <span>M-02 · Centrifugal Pump</span>
              <span>M-03 · Ventilation Blower</span>
            </div>
          </div>

          {/* Interactive Warning Indicators */}
          <div className="problem-stagger space-y-3 lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#52606D]">
              Select a Warning Sign to Inspect
            </div>

            {PROBLEM_WARNINGS.map((item) => {
              const Icon = WARNING_ICONS[item.id];
              const isSelected = item.id === selectedId;
              const useRed = item.id === 'temperature';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? useRed
                        ? 'border-[#E53935]/60 bg-white shadow-md ring-1 ring-[#E53935]/20'
                        : 'border-[#FF8A00]/65 bg-white shadow-md ring-1 ring-[#FF8A00]/20'
                      : 'border-[#E9EDF2] bg-white/80 hover:border-[#1677FF]/45 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? useRed
                            ? 'border-[#E53935]/30 bg-[#E53935]/10 text-[#E53935]'
                            : 'border-[#FF8A00]/35 bg-[#FF8A00]/12 text-[#FF8A00]'
                          : 'border-[#E9EDF2] bg-[#F7F8FA] text-[#1677FF]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#20252B]">
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] font-medium text-[#52606D]">
                          {item.unitTag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                        {item.brief}
                      </p>
                      {isSelected && (
                        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E9EDF2] pt-2.5 text-[11px]">
                          <div>
                            <span className="font-mono text-[9px] font-bold uppercase text-[#1677FF]">
                              Normal
                            </span>
                            <div className="text-[#20252B]">{item.normalHint}</div>
                          </div>
                          <div>
                            <span
                              className={`font-mono text-[9px] font-bold uppercase ${
                                useRed ? 'text-[#E53935]' : 'text-[#FF8A00]'
                              }`}
                            >
                              Warning
                            </span>
                            <div className="font-medium text-[#20252B]">{item.abnormalHint}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
