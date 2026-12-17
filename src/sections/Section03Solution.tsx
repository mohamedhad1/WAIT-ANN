import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Radio, Sparkles } from 'lucide-react';
import { FUTURE_HETEROGENEOUS_UNITS } from '../data/presentationData';

const CAPABILITIES = [
  { num: '01', text: 'Monitor different machines under distinct operating conditions.' },
  { num: '02', text: 'Collect relevant sensor data tailored to each unit.' },
  { num: '03', text: 'Understand normal operating behavior per machine.' },
  { num: '04', text: 'Detect unusual conditions using Machine Learning.' },
  { num: '05', text: 'Visualize machine performance through a unified dashboard.' },
];

export function Section03Solution() {
  const [activeUnitIndex, setActiveUnitIndex] = useState(0);
  const selectedUnit = FUTURE_HETEROGENEOUS_UNITS[activeUnitIndex];

  return (
    <section
      id="solution"
      className="relative min-h-screen w-full border-t border-[#E9EDF2] bg-[#FFFFFF] py-24 lg:py-28 bg-tech-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
              Section 03 · Our Solution
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20252B] sm:text-5xl">
              One Intelligent System. Different Machines.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E9EDF2] bg-[#F7F8FA] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#20252B]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF8A00]" />
            <span>Future Vision: 5 Heterogeneous Low-Voltage Units (Not Yet Built)</span>
          </div>
        </div>

        {/* Interactive Convergence Topology + 5 Capabilities */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Multi-Machine Convergence Diagram */}
          <div className="rounded-2xl border border-[#E9EDF2] bg-[#F7F8FA] p-5 sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#E9EDF2] pb-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1677FF]">
                Proposed Multi-Unit Convergence Topology
              </span>
              <span className="font-mono text-[10px] text-[#52606D]">
                Click any unit to inspect its fingerprint
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              {/* Left: 5 Heterogeneous Machine Nodes */}
              <div className="space-y-2.5 md:col-span-6">
                {FUTURE_HETEROGENEOUS_UNITS.map((unit, idx) => {
                  const active = idx === activeUnitIndex;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setActiveUnitIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#1677FF] bg-white shadow-sm ring-1 ring-[#1677FF]/20'
                          : 'border-[#E9EDF2] bg-white/80 hover:border-[#FF8A00]/60 hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-[#1677FF]">
                            {unit.id}
                          </span>
                          <span className="text-xs font-bold text-[#20252B]">{unit.name}</span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#52606D]">
                          {unit.sensors.join(' · ')}
                        </div>
                      </div>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                          idx === 0
                            ? 'bg-[#D7F000] text-[#20252B]'
                            : 'bg-[#E9EDF2] text-[#52606D]'
                        }`}
                      >
                        {idx === 0 ? 'STAGE 1' : 'PROPOSED'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Animated SVG Signal Convergence -> Right WATT DNA Core */}
              <div className="flex flex-col items-center md:col-span-6">
                <svg
                  viewBox="0 0 260 220"
                  className="h-52 w-full max-w-[260px]"
                  aria-label="Multiple machines converging into one WATT DNA core"
                >
                  {[24, 67, 110, 153, 196].map((y, idx) => {
                    const isSelected = idx === activeUnitIndex;
                    return (
                      <g key={y}>
                        <path
                          d={`M 10 ${y} C 85 ${y}, 105 110, 175 110`}
                          fill="none"
                          stroke={isSelected ? '#FF8A00' : 'rgba(22,119,255,0.35)'}
                          strokeWidth={isSelected ? '2.6' : '1.4'}
                          className="animate-flow-line"
                        />
                        <circle
                          cx="10"
                          cy={y}
                          r={isSelected ? 5 : 3.2}
                          fill={isSelected ? '#FF8A00' : '#1677FF'}
                        />
                      </g>
                    );
                  })}

                  {/* Central WATT DNA Core (Dark Charcoal Contrast Anchor) */}
                  <circle
                    cx="205"
                    cy="110"
                    r="40"
                    fill="#FFFFFF"
                    stroke="#1677FF"
                    strokeWidth="2"
                  />
                  <circle
                    cx="205"
                    cy="110"
                    r="29"
                    fill="#20252B"
                    stroke="#FF8A00"
                    strokeWidth="1.5"
                  />
                  <text
                    x="205"
                    y="107"
                    textAnchor="middle"
                    className="fill-white font-mono text-[10px] font-bold"
                  >
                    WATT
                  </text>
                  <text
                    x="205"
                    y="120"
                    textAnchor="middle"
                    className="fill-[#FF8A00] font-mono text-[10px] font-bold"
                  >
                    DNA
                  </text>
                </svg>

                {/* Active Unit Detail Box */}
                <motion.div
                  key={selectedUnit.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full rounded-xl border border-[#1677FF]/30 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-[#1677FF]">
                      {selectedUnit.id} · {selectedUnit.role}
                    </span>
                    <span className="font-mono text-[10px] text-[#52606D]">
                      {selectedUnit.statusNote}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#20252B]">
                    {selectedUnit.name}
                  </div>
                  <p className="mt-1 text-xs text-[#52606D]">
                    {selectedUnit.fingerprintDesc}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right: 5 Numbered System Capabilities */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.num}
                  className="flex items-start gap-4 rounded-xl border border-[#E9EDF2] bg-[#F7F8FA] p-4"
                >
                  <span
                    className={`font-mono text-sm font-bold ${
                      idx % 2 === 0 ? 'text-[#1677FF]' : 'text-[#FF8A00]'
                    }`}
                  >
                    {cap.num}
                  </span>
                  <p className="text-sm font-medium text-[#20252B]">{cap.text}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#1677FF]/25 bg-[#F7F8FA] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1677FF]">
                <Layers className="h-4 w-4 text-[#FF8A00]" />
                <span>Heterogeneous Architecture Principle</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#52606D]">
                The future target consists of <strong className="text-[#20252B]">five distinct low-voltage experimental machine units</strong>—not five identical motors—demonstrating that WATT DNA learns a dedicated baseline for each machine type. Currently, only the Stage-1 single DC motor prototype is targeted for initial implementation.
              </p>
              <div className="mt-3 flex items-center gap-4 font-mono text-[10px] font-medium text-[#20252B]">
                <span className="inline-flex items-center gap-1">
                  <Radio className="h-3 w-3 text-[#1677FF]" /> Machine-ID Telemetry
                </span>
                <span className="inline-flex items-center gap-1">
                  <Cpu className="h-3 w-3 text-[#FF8A00]" /> Per-Machine Model
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
