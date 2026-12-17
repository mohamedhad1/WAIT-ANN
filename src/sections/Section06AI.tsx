import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BrainCircuit, CheckCircle2, ShieldCheck, Sliders } from 'lucide-react';

type AiScenario = 'normal' | 'speed_change' | 'anomaly';

const ML_STEPS = [
  {
    step: 'STEP 01',
    title: 'Normal Data Collection',
    desc: 'Collect normal operating measurements across multiple valid operating speeds and safe loads.',
  },
  {
    step: 'STEP 02',
    title: 'Feature Extraction',
    desc: 'Extract Current, Voltage, Power, Temperature, Vibration RMS, and RPM into structured vectors.',
  },
  {
    step: 'STEP 03',
    title: 'Machine Learning',
    desc: 'Train an unsupervised Isolation Forest model—no fault-labeled failure dataset required.',
  },
  {
    step: 'STEP 04',
    title: 'Anomaly Detection',
    desc: 'Compare incoming measurements against learned normal behavior and flag isolated deviations.',
  },
];

const NORMAL_CLUSTER = [
  { x: 118, y: 185 }, { x: 132, y: 174 }, { x: 145, y: 182 }, { x: 126, y: 196 },
  { x: 156, y: 168 }, { x: 138, y: 162 }, { x: 162, y: 178 }, { x: 149, y: 192 },
  { x: 178, y: 154 }, { x: 192, y: 146 }, { x: 205, y: 156 }, { x: 188, y: 164 },
  { x: 224, y: 134 }, { x: 242, y: 126 }, { x: 235, y: 140 }, { x: 256, y: 120 },
  { x: 268, y: 130 }, { x: 248, y: 112 },
];

export function Section06AI() {
  const [scenario, setScenario] = useState<AiScenario>('normal');

  const activePoint =
    scenario === 'normal'
      ? { x: 148, y: 176 }
      : scenario === 'speed_change'
        ? { x: 258, y: 122 }
        : { x: 315, y: 54 };

  const isAnomaly = scenario === 'anomaly';

  return (
    <section
      id="ai"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#F7F8FA] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A00]">
            Section 06 · Artificial Intelligence
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
            Teaching Machines Their Normal Behavior
          </h2>
          <p className="mt-3 text-base text-[#52606D]">
            Using <strong className="text-[#20252B]">Isolation Forest</strong>, WATT DNA learns the multidimensional operating manifold of each machine instead of relying on rigid fixed thresholds.
          </p>
        </div>

        {/* 4-Step ML Workflow */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ML_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#E9EDF2] bg-white p-5 shadow-xs"
            >
              <div
                className={`font-mono text-[11px] font-bold ${
                  idx % 2 === 0 ? 'text-[#1677FF]' : 'text-[#FF8A00]'
                }`}
              >
                {item.step}
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold text-[#20252B]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#52606D]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Feature Vector Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#E9EDF2] bg-white px-4 py-3 shadow-xs">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#52606D] mr-2">
            Feature Vector:
          </span>
          {['Current (A)', 'Voltage (V)', 'Power (W)', 'Temperature (°C)', 'Vibration RMS', 'RPM'].map(
            (feat) => (
              <span
                key={feat}
                className="rounded-md border border-[#1677FF]/25 bg-[#1677FF]/8 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1677FF]"
              >
                {feat}
              </span>
            )
          )}
        </div>

        {/* Interactive Isolation Forest Visualizer */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-[#E9EDF2] bg-[#FFFFFF] p-5 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Left SVG Interactive Manifold */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9EDF2]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#20252B]">
                <BrainCircuit className="h-4 w-4 text-[#1677FF]" />
                <span>ISOLATION FOREST · FEATURE SPACE PROJECTION (ILLUSTRATIVE)</span>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                  isAnomaly
                    ? 'border border-[#E53935]/40 bg-[#E53935]/10 text-[#E53935]'
                    : 'border border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]'
                }`}
              >
                {isAnomaly ? (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5 text-[#E53935]" />
                    UNUSUAL BEHAVIOR
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1677FF]" />
                    NORMAL OPERATION
                  </>
                )}
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
              <svg
                viewBox="0 0 400 245"
                className="w-full h-auto max-h-[320px]"
                aria-label="Interactive Isolation Forest anomaly detection diagram"
              >
                {/* Grid lines */}
                {[50, 100, 150, 200].map((y) => (
                  <line key={y} x1="42" y1={y} x2="380" y2={y} stroke="rgba(32,37,43,0.08)" />
                ))}
                {[90, 160, 230, 300, 370].map((x) => (
                  <line key={x} x1={x} y1="20" x2={x} y2="215" stroke="rgba(32,37,43,0.08)" />
                ))}

                {/* Axes */}
                <line x1="42" y1="215" x2="382" y2="215" stroke="#94A3B8" strokeWidth="1.3" />
                <line x1="42" y1="20" x2="42" y2="215" stroke="#94A3B8" strokeWidth="1.3" />
                <text x="210" y="236" textAnchor="middle" className="fill-[#52606D] font-mono text-[9px] font-semibold">
                  OPERATING CONDITION (PWM COMMAND / RPM) →
                </text>
                <text
                  x="16"
                  y="118"
                  textAnchor="middle"
                  transform="rotate(-90 16 118)"
                  className="fill-[#52606D] font-mono text-[9px] font-semibold"
                >
                  POWER &amp; VIBRATION RMS →
                </text>

                {/* Learned Normal Operating Manifold Corridor */}
                <path
                  d="M 96 202 Q 185 162 282 104 Q 294 126 270 146 Q 175 198 112 210 Z"
                  fill="rgba(22, 119, 255, 0.1)"
                  stroke="#1677FF"
                  strokeDasharray="4 4"
                />
                <text x="168" y="135" className="fill-[#1677FF] font-mono text-[8px] font-bold">
                  LEARNED NORMAL MANIFOLD
                </text>

                {/* Isolation Forest Random Split Hyperplanes when Anomaly is active */}
                {isAnomaly && (
                  <g>
                    <line x1="286" y1="22" x2="286" y2="215" stroke="#E53935" strokeWidth="1.5" strokeDasharray="5 3" />
                    <line x1="286" y1="84" x2="380" y2="84" stroke="#E53935" strokeWidth="1.5" strokeDasharray="5 3" />
                    <rect
                      x="286"
                      y="22"
                      width="94"
                      height="62"
                      fill="rgba(229, 57, 53, 0.1)"
                    />
                    <text x="292" y="34" className="fill-[#E53935] font-mono text-[7.5px] font-bold">
                      SHORT PATH = ISOLATED
                    </text>
                  </g>
                )}

                {/* Normal Training Data Cluster */}
                {NORMAL_CLUSTER.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#1677FF"
                    fillOpacity="0.72"
                  />
                ))}

                {/* Active Evaluated Measurement */}
                <motion.g
                  animate={{ x: activePoint.x, y: activePoint.y }}
                  transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r="13"
                    fill={isAnomaly ? 'rgba(229,57,53,0.18)' : 'rgba(215,240,0,0.45)'}
                    stroke={isAnomaly ? '#E53935' : '#FF8A00'}
                    strokeWidth="2"
                  />
                  <circle cx={0} cy={0} r="5" fill={isAnomaly ? '#E53935' : '#20252B'} />
                </motion.g>
              </svg>
            </div>
          </div>

          {/* Right Scenario Controls & Scientific Nuance */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#52606D]">
                Interactive Test Scenarios
              </div>
              <div className="mt-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setScenario('normal')}
                  className={`w-full rounded-xl border p-3.5 text-left transition ${
                    scenario === 'normal'
                      ? 'border-[#1677FF] bg-[#1677FF]/[0.06] ring-1 ring-[#1677FF]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#1677FF]/45'
                  }`}
                >
                  <div className="font-display text-sm font-bold text-[#20252B]">
                    1. Normal Operation (50% PWM)
                  </div>
                  <div className="mt-1 text-xs text-[#52606D]">
                    Point lies inside dense baseline region; deep tree path length → Normal.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScenario('speed_change')}
                  className={`w-full rounded-xl border p-3.5 text-left transition ${
                    scenario === 'speed_change'
                      ? 'border-[#1677FF] bg-[#1677FF]/[0.06] ring-1 ring-[#1677FF]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#1677FF]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#20252B]">
                    <Sliders className="h-3.5 w-3.5 text-[#1677FF]" />
                    <span>2. Valid Speed Change (80% PWM)</span>
                  </div>
                  <div className="mt-1 text-xs text-[#52606D]">
                    Power and RPM increase proportionally. Because PWM/RPM context is included, this stays Normal.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScenario('anomaly')}
                  className={`w-full rounded-xl border p-3.5 text-left transition ${
                    scenario === 'anomaly'
                      ? 'border-[#E53935] bg-[#E53935]/[0.07] ring-1 ring-[#E53935]/20'
                      : 'border-[#E9EDF2] bg-[#F7F8FA] hover:border-[#E53935]/45'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#E53935]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>3. Inject Unusual Behavior</span>
                  </div>
                  <div className="mt-1 text-xs text-[#52606D]">
                    Excess power and vibration relative to RPM—quickly isolated by random tree splits → Anomaly.
                  </div>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1677FF]">
                <ShieldCheck className="h-4 w-4 text-[#FF8A00]" />
                <span>Key Engineering Safeguards</span>
              </div>
              <p className="text-xs leading-relaxed text-[#52606D]">
                • <strong className="text-[#20252B]">Context Matters:</strong> A speed change is not automatically an anomaly. The model accounts for operating conditions such as PWM command and RPM.
              </p>
              <p className="text-xs leading-relaxed text-[#52606D]">
                • <strong className="text-[#20252B]">Safe Testing:</strong> Controlled experimental anomalies are introduced safely (external vibration, monitored heating) without stalling or damaging the motor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
