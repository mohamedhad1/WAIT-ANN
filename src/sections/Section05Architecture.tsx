import { useEffect, useState } from 'react';
import { ArrowRight, Cpu, ShieldAlert } from 'lucide-react';
import { ARCHITECTURE_FLOW } from '../data/presentationData';
import { SceneShell, TechnicalSvgFallback } from '../components/three/SceneShell';
import { Esp32Board3D } from '../components/three/Esp32Board3D';
import { useReducedMotionPref } from '../hooks/usePresentation';

export function Section05Architecture() {
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ARCHITECTURE_FLOW.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const current = ARCHITECTURE_FLOW[activeStep];

  return (
    <section
      id="architecture"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#FFFFFF] py-24 lg:py-28 bg-tech-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
            Section 05 · Hardware Architecture
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
            From Physical Machines to Digital Data
          </h2>
          <p className="mt-3 text-base text-[#52606D]">
            Every sensor reading is collected at the edge, tagged with a{' '}
            <code className="rounded bg-[#E9EDF2] px-1.5 py-0.5 font-semibold text-[#1677FF]">
              machine_id
            </code>
            , and streamed over Wi-Fi to Python for preprocessing and anomaly inference.
          </p>
        </div>

        {/* 7-Stage Animated Pipeline Bar */}
        <div className="mt-10 rounded-2xl border border-[#E9EDF2] bg-[#F7F8FA] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-7">
            {ARCHITECTURE_FLOW.map((node, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                    isActive
                      ? 'border-[#FF8A00] bg-white shadow-md ring-1 ring-[#FF8A00]/25'
                      : 'border-[#E9EDF2] bg-white/85 hover:border-[#1677FF]/45 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? 'text-[#FF8A00]' : 'text-[#1677FF]'
                      }`}
                    >
                      STAGE {node.step}
                    </span>
                    {idx < ARCHITECTURE_FLOW.length - 1 && (
                      <ArrowRight
                        className={`hidden h-3.5 w-3.5 lg:block ${
                          isActive ? 'text-[#FF8A00] translate-x-0.5' : 'text-[#94A3B8]'
                        } transition-transform`}
                      />
                    )}
                  </div>
                  <div className="mt-2 font-display text-xs font-bold text-[#20252B] leading-snug">
                    {node.title}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-[#52606D] leading-tight">
                    {node.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated SVG Data Flow Bar */}
          <div className="mt-4 hidden lg:block">
            <svg viewBox="0 0 1000 18" className="w-full h-4" aria-hidden="true">
              <line x1="20" y1="9" x2="980" y2="9" stroke="#E9EDF2" strokeWidth="3" />
              <line
                x1="20"
                y1="9"
                x2="980"
                y2="9"
                stroke="#1677FF"
                strokeWidth="2.5"
                className="animate-flow-line"
              />
            </svg>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#E9EDF2] bg-white p-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF8A00]">
                Active Stage · {current.step} — {current.title}
              </span>
              <p className="mt-1 text-sm text-[#20252B]">{current.detail}</p>
            </div>
            <div className="shrink-0 rounded-lg border border-[#E9EDF2] bg-[#20252B] px-3 py-2 font-mono text-[11px] text-[#D7F000]">
              {`{ "machine_id": "M-01", "v": 12.0, "i": 0.42, "rpm": 1480 }`}
            </div>
          </div>
        </div>

        {/* Lower Split: 3D ESP32 Board + Engineering Notes */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="relative h-[320px] sm:h-[380px] rounded-2xl border border-[#E9EDF2] bg-[#F7F8FA] overflow-hidden lg:col-span-6">
            <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-lg border border-[#E9EDF2] bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold text-[#20252B]">
              ESP32 DEVKIT · <span className="text-[#1677FF]">EDGE ACQUISITION &amp; PWM CONTROL</span>
            </div>
            <SceneShell
              cameraPosition={[3.1, 2.3, 3.2]}
              fov={38}
              fallback={
                <TechnicalSvgFallback
                  title="ESP32 Microcontroller"
                  subtitle="I2C / 1-Wire / Pulse Interrupts + Wi-Fi Telemetry"
                />
              }
            >
              <Esp32Board3D reducedMotion={reducedMotion} />
            </SceneShell>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1677FF]">
                <Cpu className="h-4 w-4 text-[#FF8A00]" />
                <span>Edge Acquisition &amp; Motor Control</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#52606D]">
                <li>
                  • <strong className="text-[#20252B]">Sensor Collection:</strong> Reads electrical (INA219), vibration (MPU6050), thermal (DS18B20), and speed (RPM) channels.
                </li>
                <li>
                  • <strong className="text-[#20252B]">PWM Motor Control:</strong> Drives the low-voltage DC motor safely through a suitable motor driver using PWM duty-cycle control.
                </li>
                <li>
                  • <strong className="text-[#20252B]">Machine Identification:</strong> Tags every sample packet with its source <code className="font-semibold text-[#1677FF]">machine_id</code> before Wi-Fi transmission.
                </li>
                <li>
                  • <strong className="text-[#20252B]">Python Processing:</strong> Local host computer parses packets, computes derived features, and feeds the Isolation Forest pipeline.
                </li>
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#FF8A00]/30 bg-[#FF8A00]/[0.07] p-4">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" />
              <p className="text-xs leading-relaxed text-[#20252B]">
                <strong>Experimental Design Note:</strong> The proposed setup is designed around a single ESP32 microcontroller for the experimental bench, subject to final GPIO pin allocation, I2C address management, and communication throughput validation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
