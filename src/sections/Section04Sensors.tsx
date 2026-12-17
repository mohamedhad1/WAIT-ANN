import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, CheckCircle2 } from 'lucide-react';
import { SENSOR_SPECS } from '../data/presentationData';
import type { SensorSpec } from '../data/presentationData';
import { SceneShell, TechnicalSvgFallback } from '../components/three/SceneShell';
import { SensorModels3D } from '../components/three/SensorModels3D';
import { useReducedMotionPref } from '../hooks/usePresentation';

export function Section04Sensors() {
  const [activeId, setActiveId] = useState<SensorSpec['id']>('ina219');
  const reducedMotion = useReducedMotionPref();

  const activeSensor = SENSOR_SPECS.find((s) => s.id === activeId) ?? SENSOR_SPECS[0];

  return (
    <section
      id="sensors"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#F7F8FA] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A00]">
              Section 04 · Sensors &amp; Data Collection
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
              Every Sensor Has a Purpose
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 rounded-xl border border-[#E9EDF2] bg-white px-4 py-2.5 max-w-md shadow-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
            <p className="text-xs text-[#52606D]">
              <strong className="text-[#20252B]">Modular Selection:</strong> Not every machine requires every sensor. Sensor deployment depends on machine type and diagnostic requirements.
            </p>
          </div>
        </div>

        {/* Sensor Selector Tabs */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SENSOR_SPECS.map((sensor, index) => {
            const isSelected = sensor.id === activeId;
            return (
              <button
                key={sensor.id}
                type="button"
                onClick={() => setActiveId(sensor.id)}
                className={`rounded-xl border px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#1677FF] bg-white shadow-md ring-1 ring-[#1677FF]/20'
                    : 'border-[#E9EDF2] bg-white/80 hover:border-[#FF8A00]/60 hover:bg-white'
                }`}
              >
                <div className="font-mono text-[10px] font-semibold text-[#1677FF]">
                  0{index + 1} · {sensor.interfaceType}
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#20252B]">
                  {sensor.name}
                </div>
                <div className="mt-0.5 text-xs text-[#52606D] truncate">{sensor.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Sensor Stage + Animated Signal Link */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E9EDF2] bg-[#FFFFFF] p-5 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* 3D Sensor Model */}
          <div className="relative h-[300px] sm:h-[360px] lg:col-span-5 rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] overflow-hidden">
            <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-[#E9EDF2] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#20252B]">
              3D SENSOR MODEL · <span className="text-[#1677FF]">{activeSensor.name}</span>
            </div>
            <SceneShell
              cameraPosition={[2.5, 1.7, 2.8]}
              fov={38}
              fallback={
                <TechnicalSvgFallback
                  title={activeSensor.name}
                  subtitle={activeSensor.subtitle}
                />
              }
            >
              <SensorModels3D sensorId={activeSensor.id} reducedMotion={reducedMotion} />
            </SceneShell>
          </div>

          {/* Animated Connection Bridge (Desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center">
            <svg viewBox="0 0 120 80" className="w-full h-20" aria-hidden="true">
              <path
                d="M 5 40 H 115"
                stroke="#E9EDF2"
                strokeWidth="3"
              />
              <path
                d="M 5 40 H 115"
                stroke="#FF8A00"
                strokeWidth="2.5"
                className="animate-flow-line"
              />
              <circle cx="8" cy="40" r="4.5" fill="#1677FF" />
              <circle cx="112" cy="40" r="4.5" fill="#FF8A00" />
            </svg>
            <span className="rounded-full border border-[#E9EDF2] bg-[#F7F8FA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#20252B] text-center">
              {activeSensor.interfaceType}
            </span>
          </div>

          {/* Measured Parameter & Engineering Details */}
          <motion.div
            key={activeSensor.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:col-span-5"
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Measured Parameter
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#20252B] sm:text-3xl">
              {activeSensor.parameter}
            </h3>

            <div className="mt-4 inline-block rounded-lg border border-[#1677FF]/30 bg-[#1677FF]/8 px-3.5 py-2 font-mono text-sm font-bold text-[#1677FF]">
              {activeSensor.formulaOrMetric}
            </div>

            <ul className="mt-5 space-y-2.5">
              {activeSensor.summaryPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#52606D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#E9EDF2] pt-4 font-mono text-xs text-[#52606D]">
              Role: <span className="font-semibold text-[#20252B]">{activeSensor.purposeNote}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
