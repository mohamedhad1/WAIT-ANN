import { useState } from 'react';
import { Activity, Cpu, Flame, Gauge, ShieldAlert, Waves, Wrench } from 'lucide-react';
import { SceneShell, TechnicalSvgFallback } from '../components/three/SceneShell';
import { PrototypeRig3D } from '../components/three/PrototypeRig3D';
import type { PrototypeExperiment } from '../components/three/PrototypeRig3D';
import { useReducedMotionPref } from '../hooks/usePresentation';

export function Section08Prototype() {
  const [pwmDuty, setPwmDuty] = useState(55);
  const [experiment, setExperiment] = useState<PrototypeExperiment>('normal');
  const reducedMotion = useReducedMotionPref();

  const statusLabel =
    experiment === 'normal'
      ? 'NORMAL BASELINE'
      : experiment === 'vibration'
        ? 'CONTROLLED VIBRATION'
        : 'CONTROLLED TEMPERATURE';

  return (
    <section
      id="prototype"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#F7F8FA] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A00]">
              Section 08 · Our First Prototype
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
              Starting Small. Building Smart.
            </h2>
            <p className="mt-3 text-base text-[#52606D]">
              Before scaling to five heterogeneous units, Stage 1 focuses on{' '}
              <strong className="text-[#20252B]">one low-voltage DC motor</strong>—validating end-to-end sensing, PWM speed control, ESP32 transmission, and Isolation Forest anomaly detection.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-lg border border-[#E9EDF2] bg-white px-3.5 py-2 font-mono text-[11px] font-semibold text-[#20252B] shadow-xs">
            <Wrench className="h-3.5 w-3.5 text-[#1677FF]" />
            <span>STAGE 1 DEVELOPMENT BENCH · NOT A COMPLETED INDUSTRIAL SYSTEM</span>
          </div>
        </div>

        {/* Interactive 3D Prototype Scene + Experiment Controls */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bright Studio Container with Dark DC Motor Bench */}
          <div className="relative h-[360px] sm:h-[440px] rounded-2xl border border-[#E9EDF2] bg-[#FFFFFF] shadow-sm overflow-hidden lg:col-span-7">
            <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg border border-[#E9EDF2] bg-[#F7F8FA]/95 px-3 py-1 font-mono text-[10px] font-semibold text-[#20252B]">
                1× LOW-VOLTAGE DC MOTOR + 4 SENSORS + DRIVER + ESP32
              </span>
              <span
                className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold ${
                  experiment === 'normal'
                    ? 'border-[#1677FF]/40 bg-[#1677FF]/10 text-[#1677FF]'
                    : experiment === 'vibration'
                      ? 'border-[#FF8A00]/50 bg-[#FF8A00]/12 text-[#B45309]'
                      : 'border-[#E53935]/50 bg-[#E53935]/10 text-[#E53935]'
                }`}
              >
                {statusLabel}
              </span>
            </div>

            <SceneShell
              cameraPosition={[0.4, 2.35, 4.4]}
              fov={38}
              fallback={
                <TechnicalSvgFallback
                  title="Stage-1 DC Motor Prototype Bench"
                  subtitle="DC Motor + INA219 + MPU6050 + DS18B20 + RPM + ESP32"
                />
              }
            >
              <PrototypeRig3D
                pwmDuty={pwmDuty}
                experiment={experiment}
                reducedMotion={reducedMotion}
              />
            </SceneShell>

            <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex justify-between font-mono text-[10px] font-medium text-[#52606D]">
              <span>Left: DC Motor + MPU6050 + DS18B20 + RPM</span>
              <span>Center: PWM Driver &amp; INA219</span>
              <span>Right: ESP32</span>
            </div>
          </div>

          {/* Controls & Hardware Breakdown */}
          <div className="space-y-5 lg:col-span-5">
            {/* PWM Control Panel */}
            <div className="rounded-2xl border border-[#E9EDF2] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1677FF]">
                  <Gauge className="h-4 w-4 text-[#FF8A00]" />
                  PWM Speed Control (Safe Levels)
                </span>
                <span className="rounded bg-[#D7F000] px-2 py-0.5 font-mono text-sm font-bold text-[#20252B]">
                  {pwmDuty}%
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={90}
                step={5}
                value={pwmDuty}
                onChange={(e) => setPwmDuty(Number(e.target.value))}
                className="mt-3 w-full accent-[#1677FF] cursor-pointer"
                aria-label="PWM speed duty cycle"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] font-semibold text-[#52606D]">
                <button type="button" onClick={() => setPwmDuty(35)} className="hover:text-[#1677FF]">
                  35% Low
                </button>
                <button type="button" onClick={() => setPwmDuty(60)} className="hover:text-[#1677FF]">
                  60% Nominal
                </button>
                <button type="button" onClick={() => setPwmDuty(85)} className="hover:text-[#1677FF]">
                  85% High
                </button>
              </div>
            </div>

            {/* Experiment Mode Switcher */}
            <div className="rounded-2xl border border-[#E9EDF2] bg-white p-5 shadow-xs">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#52606D] mb-3">
                Experimental Conditions
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setExperiment('normal')}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    experiment === 'normal'
                      ? 'border-[#1677FF] bg-[#1677FF]/[0.06] ring-1 ring-[#1677FF]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#1677FF]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1677FF]">
                    <Activity className="h-3.5 w-3.5" /> NORMAL
                  </div>
                  <p className="mt-1 text-xs text-[#52606D]">
                    Stable operation with normal vibration and temperature across safe PWM steps.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setExperiment('vibration')}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    experiment === 'vibration'
                      ? 'border-[#FF8A00] bg-[#FF8A00]/[0.08] ring-1 ring-[#FF8A00]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#FF8A00]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#B45309]">
                    <Waves className="h-3.5 w-3.5 text-[#FF8A00]" /> CONTROLLED VIBRATION
                  </div>
                  <p className="mt-1 text-xs text-[#52606D]">
                    Introduce a safe, controlled external vibration condition without stalling the shaft.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setExperiment('temperature')}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    experiment === 'temperature'
                      ? 'border-[#E53935] bg-[#E53935]/[0.08] ring-1 ring-[#E53935]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#E53935]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#E53935]">
                    <Flame className="h-3.5 w-3.5" /> CONTROLLED TEMPERATURE
                  </div>
                  <p className="mt-1 text-xs text-[#52606D]">
                    Introduce a monitored temperature variation without exceeding safe thermal limits.
                  </p>
                </button>
              </div>
            </div>

            {/* Hardware Checklist */}
            <div className="rounded-xl border border-[#E9EDF2] bg-white p-4 shadow-xs">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#20252B]">
                <Cpu className="h-3.5 w-3.5 text-[#1677FF]" />
                <span>Stage-1 Hardware Stack</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px] font-medium text-[#20252B]">
                {['ESP32', '1× DC Motor', 'Motor Driver (PWM)', 'INA219', 'MPU6050', 'DS18B20', 'RPM Sensor'].map(
                  (hw) => (
                    <span key={hw} className="rounded border border-[#E9EDF2] bg-[#F7F8FA] px-2 py-1">
                      {hw}
                    </span>
                  )
                )}
              </div>
              <div className="mt-3 flex items-start gap-2 text-[11px] text-[#52606D]">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8A00]" />
                <span>
                  AI objective: learn normal behavior from safe runs and identify unusual measurements during controlled experiments.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
