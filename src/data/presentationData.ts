export interface SectionMeta {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', number: '01', shortLabel: 'Intro', title: 'WATT DNA' },
  { id: 'problem', number: '02', shortLabel: 'Challenge', title: 'The Industrial Challenge' },
  { id: 'solution', number: '03', shortLabel: 'Solution', title: 'One Intelligent System' },
  { id: 'sensors', number: '04', shortLabel: 'Sensors', title: 'Every Sensor Has a Purpose' },
  { id: 'architecture', number: '05', shortLabel: 'Architecture', title: 'Hardware Architecture' },
  { id: 'ai', number: '06', shortLabel: 'AI Model', title: 'Isolation Forest AI' },
  { id: 'dashboard', number: '07', shortLabel: 'Dashboard', title: 'Smart Dashboard' },
  { id: 'prototype', number: '08', shortLabel: 'Prototype', title: 'First DC Prototype' },
  { id: 'roadmap', number: '09', shortLabel: 'Roadmap', title: 'Future Roadmap' },
];

export interface WarningIndicator {
  id: 'energy' | 'temperature' | 'vibration' | 'rpm';
  label: string;
  machineName: string;
  unitTag: string;
  brief: string;
  normalHint: string;
  abnormalHint: string;
}

export const PROBLEM_WARNINGS: WarningIndicator[] = [
  {
    id: 'energy',
    label: 'Unusual Energy Consumption',
    machineName: 'DC Drive Unit M-01',
    unitTag: 'POWER & CURRENT',
    brief: 'Current draw spikes above the expected baseline for the active load.',
    normalHint: 'Steady power draw matching operating speed',
    abnormalHint: 'Unexplained current surge (+42% illustrative)',
  },
  {
    id: 'temperature',
    label: 'Abnormal Temperature',
    machineName: 'Pump Assembly M-02',
    unitTag: 'THERMAL DRIFT',
    brief: 'Gradual thermal rise signals friction, overload, or blocked cooling.',
    normalHint: 'Stable thermal equilibrium during operation',
    abnormalHint: 'Continuous housing heat buildup',
  },
  {
    id: 'vibration',
    label: 'Unexpected Vibration',
    machineName: 'Ventilation Blower M-03',
    unitTag: 'MECHANICAL RMS',
    brief: 'Elevated multi-axis RMS oscillation indicates imbalance or loose mounts.',
    normalHint: 'Low, uniform tri-axial RMS vibration',
    abnormalHint: 'High-amplitude oscillation spikes',
  },
  {
    id: 'rpm',
    label: 'Unusual Rotational Speed',
    machineName: 'DC Drive Unit M-01',
    unitTag: 'SPEED DEVIATION',
    brief: 'RPM drops unexpectedly relative to the applied PWM command.',
    normalHint: 'RPM tracks PWM duty cycle consistently',
    abnormalHint: 'Speed lag under excessive mechanical drag',
  },
];

export interface HeterogeneousUnit {
  id: string;
  name: string;
  role: string;
  sensors: string[];
  fingerprintDesc: string;
  statusNote: string;
}

export const FUTURE_HETEROGENEOUS_UNITS: HeterogeneousUnit[] = [
  {
    id: 'UNIT-01',
    name: 'Low-Voltage DC Drive Motor',
    role: 'Primary Stage-1 Prototype Unit',
    sensors: ['INA219', 'MPU6050', 'DS18B20', 'RPM Sensor'],
    fingerprintDesc: 'PWM-speed-indexed power, thermal, and vibration baseline',
    statusNote: 'First Prototype Target',
  },
  {
    id: 'UNIT-02',
    name: 'Mini Centrifugal Water Pump',
    role: 'Proposed Fluid Load Unit',
    sensors: ['INA219', 'DS18B20', 'MPU6050'],
    fingerprintDesc: 'Flow-load current signature and cavitation vibration profile',
    statusNote: 'Proposed Future Unit',
  },
  {
    id: 'UNIT-03',
    name: 'Low-Voltage Industrial Fan',
    role: 'Proposed Airflow Unit',
    sensors: ['INA219', 'RPM Sensor', 'MPU6050'],
    fingerprintDesc: 'Aerodynamic drag vs. RPM and blade-imbalance RMS',
    statusNote: 'Proposed Future Unit',
  },
  {
    id: 'UNIT-04',
    name: 'Mini Conveyor Belt Drive',
    role: 'Proposed Variable-Torque Unit',
    sensors: ['INA219', 'RPM Sensor', 'DS18B20'],
    fingerprintDesc: 'Belt tension current draw and shaft speed stability',
    statusNote: 'Proposed Future Unit',
  },
  {
    id: 'UNIT-05',
    name: 'Compact Piston Air Pump',
    role: 'Proposed Cyclic-Load Unit',
    sensors: ['INA219', 'MPU6050', 'DS18B20'],
    fingerprintDesc: 'Periodic compression current pulses and housing temperature',
    statusNote: 'Proposed Future Unit',
  },
];

export interface SensorSpec {
  id: 'ina219' | 'mpu6050' | 'ds18b20' | 'rpm';
  name: string;
  subtitle: string;
  parameter: string;
  interfaceType: string;
  formulaOrMetric: string;
  summaryPoints: string[];
  purposeNote: string;
}

export const SENSOR_SPECS: SensorSpec[] = [
  {
    id: 'ina219',
    name: 'INA219',
    subtitle: 'Current & Voltage Sensor',
    parameter: 'Electrical Power & Energy',
    interfaceType: 'I2C Digital Bus',
    formulaOrMetric: 'P = V × I',
    summaryPoints: [
      'Measures DC bus voltage and current within its supported specifications.',
      'Enables instantaneous power calculation (P = V × I) and energy tracking.',
      'Core electrical signature input for every monitored unit.',
    ],
    purposeNote: 'Essential for electrical energy fingerprinting.',
  },
  {
    id: 'mpu6050',
    name: 'MPU6050',
    subtitle: '3-Axis Accelerometer & Gyroscope',
    parameter: 'Mechanical Vibration (RMS)',
    interfaceType: 'I2C Digital Bus',
    formulaOrMetric: 'RMS = √(1/N Σ a²)',
    summaryPoints: [
      'Captures acceleration across X, Y, and Z axes simultaneously.',
      'Processed in Python to compute vibration indicators such as RMS.',
      'Reveals imbalance, misalignment, or mechanical stress early.',
    ],
    purposeNote: 'Deployed on machines with rotating or reciprocating dynamics.',
  },
  {
    id: 'ds18b20',
    name: 'DS18B20',
    subtitle: 'Digital Temperature Probe',
    parameter: 'Thermal Behavior (°C)',
    interfaceType: '1-Wire Digital Protocol',
    formulaOrMetric: 'ΔT / Δt Thermal Drift',
    summaryPoints: [
      'Measures machine casing or ambient operating temperature.',
      'Tracks safe thermal limits and gradual overheating trends.',
      'Supports correlation between electrical overload and heat buildup.',
    ],
    purposeNote: 'Selected where thermal stress or friction is critical.',
  },
  {
    id: 'rpm',
    name: 'RPM Sensor',
    subtitle: 'Optical or Hall-Effect Speed Sensor',
    parameter: 'Rotational Speed (RPM)',
    interfaceType: 'Digital Pulse / Interrupt',
    formulaOrMetric: 'RPM = (Pulses / Slots) × 60 / Δt',
    summaryPoints: [
      'Detects shaft rotation via optical slot interrupter or Hall-effect magnet.',
      'Measures actual rotational speed in revolutions per minute (RPM).',
      'Contextualizes power changes against intentional speed variations.',
    ],
    purposeNote: 'Used on variable-speed motors and rotating assemblies.',
  },
];

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
}

export const ARCHITECTURE_FLOW: ArchitectureNode[] = [
  {
    id: 'machines',
    step: '01',
    title: 'Experimental Machines',
    subtitle: 'Low-voltage physical units',
    detail: 'Starts with one DC motor prototype; designed to scale to diverse low-voltage machines.',
  },
  {
    id: 'sensors',
    step: '02',
    title: 'Appropriate Sensors',
    subtitle: 'INA219 · MPU6050 · DS18B20 · RPM',
    detail: 'Tailored sensor set per machine type captures electrical, thermal, and mechanical state.',
  },
  {
    id: 'esp32',
    step: '03',
    title: 'ESP32 Microcontroller',
    subtitle: 'Acquisition + PWM Control',
    detail: 'Collects measurements tagged with Machine ID and drives the DC motor via PWM.',
  },
  {
    id: 'wifi',
    step: '04',
    title: 'Wi-Fi Transmission',
    subtitle: 'Local network telemetry',
    detail: 'Streams structured sensor packets wirelessly from the bench to the host computer.',
  },
  {
    id: 'python',
    step: '05',
    title: 'Python Processing',
    subtitle: 'Cleaning & Feature Extraction',
    detail: 'Computes power (V × I), vibration RMS, and aligns features per Machine ID.',
  },
  {
    id: 'ml',
    step: '06',
    title: 'Machine Learning',
    subtitle: 'Isolation Forest Model',
    detail: 'Learns each machine’s normal behavior across operating speeds and flags deviations.',
  },
  {
    id: 'dashboard',
    step: '07',
    title: 'WATT DNA Dashboard',
    subtitle: 'Status, Fingerprints & Alerts',
    detail: 'Visualizes live telemetry, energy usage, and explainable operator alerts.',
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  status: 'ACTIVE STAGE' | 'NEXT STEP' | 'PLANNED' | 'FUTURE VISION';
  summary: string;
  deliverables: string[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'PHASE 01',
    title: 'DC Motor Prototype',
    status: 'ACTIVE STAGE',
    summary: 'Assemble and validate a single low-voltage DC motor testbench with ESP32, motor driver, and four sensor modalities.',
    deliverables: ['PWM speed control', 'INA219 + MPU6050 + DS18B20 + RPM', 'Safe telemetry logging'],
  },
  {
    phase: 'PHASE 02',
    title: 'Data Collection & AI Validation',
    status: 'NEXT STEP',
    summary: 'Record normal datasets across multiple safe PWM levels and test Isolation Forest detection with safe controlled anomalies.',
    deliverables: ['Normal baseline dataset', 'Controlled vibration & thermal tests', 'False-positive tuning with RPM context'],
  },
  {
    phase: 'PHASE 03',
    title: 'Heterogeneous Experimental Machines',
    status: 'PLANNED',
    summary: 'Integrate up to five distinct low-voltage experimental machine units, each equipped with task-appropriate sensors.',
    deliverables: ['5 distinct machine behaviors', 'Machine-ID telemetry tagging', 'Per-machine Energy Fingerprints'],
  },
  {
    phase: 'PHASE 04',
    title: 'Unified Monitoring Dashboard',
    status: 'PLANNED',
    summary: 'Unify multi-machine telemetry, historical charts, Energy Passports, and explainable alerts in one interface.',
    deliverables: ['Multi-unit status view', 'Explainable anomaly alerts', 'Historical behavior tracking'],
  },
  {
    phase: 'PHASE 05',
    title: 'Scalable Industrial Monitoring',
    status: 'FUTURE VISION',
    summary: 'Evolve the validated academic architecture toward affordable smart monitoring for real workshops and SMEs.',
    deliverables: ['Isolated AC-safe sensing adapters', 'Fleet-wide energy intelligence', 'Predictive maintenance insights'],
  },
];
