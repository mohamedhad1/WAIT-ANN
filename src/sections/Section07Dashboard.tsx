import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Flame,
  Gauge,
  Radio,
  Waves,
  Zap,
} from 'lucide-react';
import { useReducedMotionPref } from '../hooks/usePresentation';

type MachineStatus = 'NORMAL' | 'WARNING' | 'ANOMALY';

interface SimulatedMachine {
  id: string;
  name: string;
  stageTag: string;
  baseVoltage: number;
  baseCurrent: number;
  baseTemp: number;
  baseVib: number;
  baseRpm: number;
  energyWh: number;
  status: MachineStatus;
  alertTitle?: string;
  alertWhy?: string;
  alertAction?: string;
}

const INITIAL_MACHINES: SimulatedMachine[] = [
  {
    id: 'M-01',
    name: 'DC Motor Prototype',
    stageTag: 'Stage-1 Target',
    baseVoltage: 12.0,
    baseCurrent: 0.44,
    baseTemp: 29.4,
    baseVib: 0.14,
    baseRpm: 1520,
    energyWh: 18.6,
    status: 'NORMAL',
  },
  {
    id: 'M-02',
    name: 'Centrifugal Pump',
    stageTag: 'Future Unit Concept',
    baseVoltage: 12.0,
    baseCurrent: 0.92,
    baseTemp: 36.8,
    baseVib: 0.46,
    baseRpm: 1890,
    energyWh: 31.2,
    status: 'ANOMALY',
    alertTitle: 'Elevated Current & Vibration RMS',
    alertWhy: 'Power draw (+38%) and tri-axial vibration rose simultaneously relative to RPM baseline.',
    alertAction: 'Inspect pump impeller clearance, shaft coupling, and fluid intake load.',
  },
  {
    id: 'M-03',
    name: 'Industrial Fan Unit',
    stageTag: 'Future Unit Concept',
    baseVoltage: 12.0,
    baseCurrent: 0.36,
    baseTemp: 33.9,
    baseVib: 0.24,
    baseRpm: 2140,
    energyWh: 14.1,
    status: 'WARNING',
    alertTitle: 'Mild Thermal Drift Detected',
    alertWhy: 'Housing temperature trending +4.2°C above normal baseline at constant speed.',
    alertAction: 'Check airflow obstruction and monitor DS18B20 trend.',
  },
  {
    id: 'M-04',
    name: 'Conveyor Belt Drive',
    stageTag: 'Future Unit Concept',
    baseVoltage: 12.0,
    baseCurrent: 0.58,
    baseTemp: 28.6,
    baseVib: 0.16,
    baseRpm: 980,
    energyWh: 22.4,
    status: 'NORMAL',
  },
];

export function Section07Dashboard() {
  const reducedMotion = useReducedMotionPref();
  const [selectedId, setSelectedId] = useState<string>('M-01');
  const [injectM1Anomaly, setInjectM1Anomaly] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 1200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const machines = useMemo(() => {
    return INITIAL_MACHINES.map((m) => {
      if (m.id === 'M-01' && injectM1Anomaly) {
        return {
          ...m,
          baseCurrent: 0.86,
          baseTemp: 37.5,
          baseVib: 0.49,
          baseRpm: 1280,
          status: 'ANOMALY' as MachineStatus,
          alertTitle: 'Simulated Controlled Anomaly (M-01)',
          alertWhy: 'Current surged while RPM dipped and vibration RMS tripled.',
          alertAction: 'Inspect motor load, shaft alignment, and casing temperature.',
        };
      }
      return m;
    });
  }, [injectM1Anomaly]);

  const active = machines.find((m) => m.id === selectedId) ?? machines[0];

  const jitter = (offset: number, amp: number) =>
    Math.sin(tick * 0.85 + offset) * amp + Math.cos(tick * 0.4 + offset) * (amp * 0.4);

  const voltage = +(active.baseVoltage + jitter(1, 0.08)).toFixed(2);
  const current = +(active.baseCurrent + jitter(2, 0.025)).toFixed(2);
  const power = +(voltage * current).toFixed(2);
  const temp = +(active.baseTemp + jitter(3, 0.25)).toFixed(1);
  const vibRms = +(active.baseVib + jitter(4, 0.018)).toFixed(3);
  const rpm = Math.round(active.baseRpm + jitter(5, 18));
  const energy = +(active.energyWh + tick * 0.02).toFixed(2);

  const historyPoints = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const idx = tick - (17 - i);
      const wave = Math.sin(idx * 0.7) * 0.08 + Math.cos(idx * 0.35) * 0.05;
      const pVal = active.baseVoltage * (active.baseCurrent + wave);
      const vVal = active.baseVib + Math.sin(idx * 0.9) * 0.04;
      return { pVal, vVal };
    });
  }, [active.baseCurrent, active.baseVib, active.baseVoltage, tick]);

  const powerPath = useMemo(() => {
    const maxP = 14;
    return historyPoints
      .map((pt, i) => {
        const x = 12 + (i / 17) * 376;
        const y = 112 - Math.min(96, (pt.pVal / maxP) * 90);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [historyPoints]);

  const vibPath = useMemo(() => {
    const maxV = 0.7;
    return historyPoints
      .map((pt, i) => {
        const x = 12 + (i / 17) * 376;
        const y = 112 - Math.min(96, (pt.vVal / maxV) * 90);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [historyPoints]);

  const statusStyles: Record<MachineStatus, string> = {
    NORMAL: 'border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]',
    WARNING: 'border-[#FF8A00]/45 bg-[#FF8A00]/12 text-[#B45309]',
    ANOMALY: 'border-[#E53935]/45 bg-[#E53935]/10 text-[#E53935]',
  };

  return (
    <section
      id="dashboard"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#FFFFFF] py-24 lg:py-28 bg-tech-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Section 07 · Smart Monitoring Dashboard
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
              The Digital View of Every Machine
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[#FF8A00]/40 bg-[#FF8A00]/10 px-3.5 py-2 font-mono text-[11px] font-semibold text-[#B45309]">
            <Radio className="h-3.5 w-3.5 text-[#FF8A00]" />
            <span>PROPOSED DASHBOARD PROTOTYPE · SIMULATED ILLUSTRATIVE DATA</span>
          </div>
        </div>

        {/* Light Industrial Monitoring App Frame */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E9EDF2] bg-[#FFFFFF] shadow-lg">
          {/* App Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9EDF2] bg-[#F7F8FA] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#20252B]">
                <Cpu className="h-4 w-4 text-[#FF8A00]" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold tracking-wider text-[#20252B]">
                  WATT DNA // TELEMETRY CONSOLE
                </div>
                <div className="font-mono text-[10px] text-[#52606D]">
                  Local Isolation Forest Inference · Illustrative Stream
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {selectedId === 'M-01' && (
                <button
                  type="button"
                  onClick={() => setInjectM1Anomaly((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                    injectM1Anomaly
                      ? 'border-[#1677FF] bg-[#1677FF] text-white'
                      : 'border-[#E53935]/40 bg-[#E53935]/10 text-[#E53935] hover:bg-[#E53935] hover:text-white'
                  }`}
                >
                  {injectM1Anomaly ? 'Restore M-01 Normal' : 'Simulate Anomaly on M-01'}
                </button>
              )}
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#D7F000] px-2.5 py-1 font-mono text-[10px] font-bold text-[#20252B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#20252B] animate-pulse" />
                LIVE SIM
              </span>
            </div>
          </div>

          {/* App Body: Left Fleet Selector + Main Telemetry Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Fleet Selector */}
            <div className="border-b border-[#E9EDF2] bg-[#F7F8FA] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#52606D] mb-3">
                Monitored Units
              </div>
              <div className="space-y-2">
                {machines.map((m) => {
                  const isSelected = m.id === active.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedId(m.id)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? 'border-[#1677FF] bg-white shadow-sm ring-1 ring-[#1677FF]/20'
                          : 'border-[#E9EDF2] bg-white/70 hover:border-[#1677FF]/40 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#20252B]">{m.id}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold border ${statusStyles[m.status]}`}
                        >
                          {m.status}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#20252B]">{m.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#52606D]">{m.stageTag}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Telemetry Workspace */}
            <div className="p-5 sm:p-6 lg:col-span-9 space-y-6 bg-white">
              {/* Active Machine Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9EDF2] pb-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#1677FF]">{active.id}</span>
                    <h3 className="font-display text-xl font-bold text-[#20252B]">{active.name}</h3>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#52606D]">
                    Energy Fingerprint Active · Total Simulated Energy:{' '}
                    <span className="font-bold text-[#20252B]">{energy} Wh</span>
                  </div>
                </div>

                <div
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-bold ${statusStyles[active.status]}`}
                >
                  {active.status === 'NORMAL' && <CheckCircle2 className="h-4 w-4" />}
                  {active.status === 'WARNING' && <AlertTriangle className="h-4 w-4" />}
                  {active.status === 'ANOMALY' && <AlertOctagon className="h-4 w-4" />}
                  <span>STATUS: {active.status}</span>
                </div>
              </div>

              {/* Integrated Telemetry Metrics Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">CURRENT</span>
                    <Zap className="h-3.5 w-3.5 text-[#FF8A00]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#20252B]">
                    {current} <span className="text-xs text-[#52606D]">A</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">VOLTAGE</span>
                    <Activity className="h-3.5 w-3.5 text-[#1677FF]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#20252B]">
                    {voltage} <span className="text-xs text-[#52606D]">V</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#1677FF]/25 bg-[#1677FF]/[0.05] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">POWER</span>
                    <Zap className="h-3.5 w-3.5 text-[#1677FF]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#1677FF]">
                    {power} <span className="text-xs text-[#52606D]">W</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">TEMP</span>
                    <Flame className="h-3.5 w-3.5 text-[#E53935]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#20252B]">
                    {temp} <span className="text-xs text-[#52606D]">°C</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">VIB RMS</span>
                    <Waves className="h-3.5 w-3.5 text-[#FF8A00]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#20252B]">
                    {vibRms} <span className="text-xs text-[#52606D]">g</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-3">
                  <div className="flex items-center justify-between text-[#52606D]">
                    <span className="font-mono text-[10px] font-semibold">SPEED</span>
                    <Gauge className="h-3.5 w-3.5 text-[#1677FF]" />
                  </div>
                  <div className="mt-1.5 font-mono text-lg font-bold text-[#20252B]">
                    {rpm} <span className="text-xs text-[#52606D]">RPM</span>
                  </div>
                </div>
              </div>

              {/* Charts + Explainable Alert Panel */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Historical Dual-Trace Chart */}
                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-4 lg:col-span-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#20252B]">
                      Simulated Historical Trends (Power W &amp; Vibration RMS)
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[10px] font-semibold">
                      <span className="text-[#1677FF]">● Power (W)</span>
                      <span className="text-[#FF8A00]">● Vib RMS</span>
                    </div>
                  </div>
                  <svg viewBox="0 0 400 124" className="w-full h-36 rounded-lg bg-white border border-[#E9EDF2]">
                    {[28, 56, 84, 112].map((y) => (
                      <line key={y} x1="12" y1={y} x2="388" y2={y} stroke="#E9EDF2" />
                    ))}
                    <path
                      d={powerPath}
                      fill="none"
                      stroke="#1677FF"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d={vibPath}
                      fill="none"
                      stroke="#FF8A00"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Explainable Anomaly Alert Box */}
                <div className="rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-4 lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#52606D]">
                      Explainable Alert Engine
                    </div>
                    {active.status === 'NORMAL' ? (
                      <div className="mt-3 rounded-lg border border-[#1677FF]/30 bg-white p-3.5">
                        <div className="font-mono text-xs font-bold text-[#1677FF]">
                          Operating Within Learned Energy Fingerprint
                        </div>
                        <p className="mt-1.5 text-xs text-[#52606D]">
                          Power, temperature, vibration RMS, and RPM are consistent with {active.id}’s normal operating profile.
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`mt-3 rounded-lg border p-3.5 bg-white ${
                          active.status === 'ANOMALY'
                            ? 'border-[#E53935]/50'
                            : 'border-[#FF8A00]/50'
                        }`}
                      >
                        <div
                          className={`font-mono text-xs font-bold ${
                            active.status === 'ANOMALY' ? 'text-[#E53935]' : 'text-[#B45309]'
                          }`}
                        >
                          {active.alertTitle}
                        </div>
                        <p className="mt-1.5 text-xs text-[#20252B]">
                          <strong>Why:</strong> {active.alertWhy}
                        </p>
                        <p className="mt-1.5 text-xs text-[#1677FF] font-medium">
                          <strong>Suggested Check:</strong> {active.alertAction}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 font-mono text-[10px] text-[#52606D]">
                    All telemetry &amp; alerts above are simulated for concept demonstration.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
