/**
 * Shared configuration + logic for the sensor → decision → actuator simulators.
 * Used both at build time (to render markup) and in the browser (to run the loop).
 */

export type SimMode = 'thermostat' | 'distance' | 'lab6' | 'lab7' | 'smartpot';

export interface SensorDef {
  id: string;
  label: string;
  /** Variable name used in the Blockly program. */
  varName: string;
  unit: string;
  icon: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** Change per tick when auto-running, before actuator effects. */
  drift: (t: number, v: number) => number;
}

export interface ThresholdDef {
  id: string;
  label: string;
  varName: string;
  sensor: string;
  value: number;
  editable: boolean;
}

export interface ActuatorDef {
  id: string;
  label: string;
  icon: string;
  pin: string;
  kind: 'led' | 'fan' | 'pump' | 'lamp' | 'speaker' | 'window';
  color?: string;
}

export interface ActuatorState {
  on: boolean;
  detail: string;
  /** Optional intensity 0-1 (speaker volume). */
  level?: number;
}

export interface SimConfig {
  title: string;
  sensors: SensorDef[];
  thresholds: ThresholdDef[];
  actuators: ActuatorDef[];
  decide: (s: Record<string, number>, th: Record<string, number>) => Record<string, ActuatorState>;
  /** Effect of active actuators on sensors per tick. */
  effects: (a: Record<string, ActuatorState>) => Record<string, number>;
  print: (s: Record<string, number>, a: Record<string, ActuatorState>, i: number) => string[];
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const f1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
const f2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);
const toC = (f: number) => ((f - 32) * 5) / 9;
const wave = (t: number, period: number, amp: number) => Math.sin((t / period) * Math.PI * 2) * amp;

export const SIMS: Record<SimMode, SimConfig> = {
  thermostat: {
    title: 'Thermostat simulator',
    sensors: [
      { id: 'temp', label: 'Temperature', varName: 'temp_F', unit: '°F', icon: 'thermometer', min: 50, max: 95, step: 0.5, value: 74, drift: (t) => 0.35 + wave(t, 40, 0.2) },
      { id: 'rh', label: 'Relative humidity', varName: 'rh', unit: '%', icon: 'droplets', min: 10, max: 95, step: 1, value: 48, drift: (t) => wave(t, 30, 0.8) },
    ],
    thresholds: [{ id: 'temp', label: 'Temperature threshold', varName: 'threshold', sensor: 'temp', value: 70, editable: false }],
    actuators: [
      { id: 'ac', label: 'AC indicator', icon: 'wind', pin: 'P26', kind: 'led', color: '#38bdf8' },
      { id: 'heater', label: 'Heater indicator', icon: 'flame', pin: 'P27', kind: 'led', color: '#f97316' },
    ],
    decide: (s, th) => ({
      ac: { on: s.temp > th.temp, detail: s.temp > th.temp ? 'Blinking every 300 ms' : 'Off' },
      heater: { on: s.temp <= th.temp, detail: s.temp <= th.temp ? 'Blinking every 300 ms' : 'Off' },
    }),
    effects: (a) => ({ temp: (a.ac?.on ? -0.9 : 0) + (a.heater?.on ? 0.9 : 0) }),
    print: (s, a, i) => [
      `Reading # ${i}`,
      `Temp: ${f1(s.temp)} F`,
      `Temp: ${f2(toC(s.temp))} C`,
      `RH = ${Math.round(s.rh)} %`,
      a.ac.on ? '<span class="t-warn">Turn on AC</span>' : '<span class="t-warn">Turn on the heater</span>',
    ],
  },

  distance: {
    title: 'Proximity alarm simulator',
    sensors: [
      { id: 'distance', label: 'Distance', varName: 'distance', unit: 'cm', icon: 'ruler', min: 2, max: 100, step: 1, value: 64, drift: (t) => wave(t, 24, 7) },
    ],
    thresholds: [
      { id: 'far', label: 'Far boundary', varName: 'far', sensor: 'distance', value: 50, editable: false },
      { id: 'near', label: 'Near boundary', varName: 'near', sensor: 'distance', value: 30, editable: false },
    ],
    actuators: [{ id: 'speaker', label: 'Speaker (techloop.wav)', icon: 'volume-2', pin: 'SD audio', kind: 'speaker' }],
    decide: (s, th) => {
      const d = s.distance;
      if (d >= th.far) return { speaker: { on: false, detail: 'Silent', level: 0 } };
      if (d >= th.near) return { speaker: { on: true, detail: 'Volume 7', level: 0.7 } };
      return { speaker: { on: true, detail: 'Volume 10', level: 1 } };
    },
    effects: () => ({}),
    print: (s) => {
      const d = Math.round(s.distance);
      const rule = d >= 50 ? 'distance ≥ 50' : d >= 30 ? '30 ≤ distance < 50' : 'distance < 30';
      return [`distance: ${d} cm`, `<span class="t-warn">${rule}</span>`];
    },
  },

  lab6: {
    title: 'Greenhouse light & irrigation simulator',
    sensors: [
      { id: 'par', label: 'PAR (AD3)', varName: 'par', unit: 'raw', icon: 'sun', min: 0, max: 500, step: 1, value: 260, drift: (t) => wave(t, 36, 14) },
      { id: 'moisture', label: 'Soil moisture (AD2)', varName: 'moisture', unit: 'raw', icon: 'droplets', min: 0, max: 500, step: 1, value: 300, drift: () => -7 },
    ],
    thresholds: [
      { id: 'par', label: 'PAR threshold', varName: 'par_threshold', sensor: 'par', value: 200, editable: true },
      { id: 'moisture', label: 'Moisture threshold', varName: 'moisture_threshold', sensor: 'moisture', value: 220, editable: true },
    ],
    actuators: [
      { id: 'lamp', label: 'Light source', icon: 'lamp', pin: 'P26', kind: 'lamp' },
      { id: 'pump', label: 'Irrigation pump', icon: 'droplets', pin: 'P27', kind: 'pump' },
    ],
    decide: (s, th) => ({
      lamp: { on: s.par < th.par, detail: s.par < th.par ? 'ON (pin 26 high)' : 'OFF (pin 26 low)' },
      pump: { on: s.moisture < th.moisture, detail: s.moisture < th.moisture ? 'ON (pin 27 high)' : 'OFF (pin 27 low)' },
    }),
    effects: (a) => ({ par: a.lamp?.on ? 22 : 0, moisture: a.pump?.on ? 26 : 0 }),
    print: (s, a, i) => [
      `Iteration: ${i}`,
      `PAR: ${Math.round(s.par)}`,
      `Soil moisture: ${Math.round(s.moisture)}`,
      `<span class="t-warn">The light source is ${a.lamp.on ? 'ON' : 'OFF'}!</span>`,
      `<span class="t-warn">The irrigation pump is ${a.pump.on ? 'ON' : 'OFF'}!</span>`,
    ],
  },

  lab7: {
    title: 'Greenhouse actuator simulator',
    sensors: [
      { id: 'rh', label: 'Relative humidity (P14)', varName: 'rh', unit: '%', icon: 'droplets', min: 10, max: 100, step: 1, value: 58, drift: () => 1.1 },
      { id: 'moisture', label: 'Soil moisture (AD2)', varName: 'moisture', unit: 'V×100', icon: 'sprout', min: 0, max: 500, step: 1, value: 300, drift: () => -7 },
    ],
    thresholds: [
      { id: 'rh', label: 'RH threshold', varName: 'rh_threshold', sensor: 'rh', value: 65, editable: true },
      { id: 'moisture', label: 'Moisture threshold', varName: 'moisture_threshold', sensor: 'moisture', value: 220, editable: true },
    ],
    actuators: [
      { id: 'fan', label: 'Fan (servo, pins 16/17)', icon: 'fan', pin: 'P16', kind: 'fan' },
      { id: 'pump', label: 'Peristaltic pump (relay 1)', icon: 'droplets', pin: 'P13', kind: 'pump' },
    ],
    decide: (s, th) => ({
      fan: { on: s.rh > th.rh, detail: s.rh > th.rh ? 'Speed 360°/s' : 'Speed 0°/s' },
      pump: { on: s.moisture < th.moisture, detail: s.moisture < th.moisture ? 'ON (pin 13 high)' : 'OFF (pin 13 low)' },
    }),
    effects: (a) => ({ rh: a.fan?.on ? -3 : 0, moisture: a.pump?.on ? 26 : 0 }),
    print: (s, a, i) => [
      `Iteration: ${i}`,
      `RH: ${Math.round(s.rh)} %`,
      `Soil moisture: ${Math.round(s.moisture)}`,
      `<span class="t-warn">Fan is ${a.fan.on ? 'ON' : 'OFF'}!</span>`,
      `<span class="t-warn">The irrigation pump is ${a.pump.on ? 'ON' : 'OFF'}!</span>`,
    ],
  },

  smartpot: {
    title: 'Smart pot control room',
    sensors: [
      { id: 'temp', label: 'Temperature (P14)', varName: 'temp', unit: '°F', icon: 'thermometer', min: 50, max: 100, step: 0.5, value: 76, drift: (t) => 0.3 + wave(t, 50, 0.25) },
      { id: 'rh', label: 'Relative humidity (P14)', varName: 'rh', unit: '%', icon: 'droplets', min: 10, max: 100, step: 1, value: 58, drift: () => 0.9 },
      { id: 'par', label: 'PAR (AD3)', varName: 'par', unit: 'raw', icon: 'sun', min: 0, max: 500, step: 1, value: 240, drift: (t) => wave(t, 40, 15) - 2 },
      { id: 'moisture', label: 'Soil moisture (AD2)', varName: 'moisture', unit: 'raw', icon: 'sprout', min: 0, max: 500, step: 1, value: 280, drift: () => -6 },
    ],
    thresholds: [
      { id: 'temp', label: 'temp_threshold', varName: 'temp_threshold', sensor: 'temp', value: 80, editable: true },
      { id: 'rh', label: 'rh_threshold', varName: 'rh_threshold', sensor: 'rh', value: 65, editable: true },
      { id: 'par', label: 'par_threshold', varName: 'par_threshold', sensor: 'par', value: 200, editable: true },
      { id: 'moisture', label: 'moisture_threshold', varName: 'moisture_threshold', sensor: 'moisture', value: 220, editable: true },
    ],
    actuators: [
      { id: 'fan', label: 'Fan LED', icon: 'fan', pin: 'P26', kind: 'fan' },
      { id: 'window', label: 'Window servo', icon: 'wind', pin: 'P16', kind: 'window' },
      { id: 'lamp', label: 'Grow lamp (relay 2)', icon: 'lamp', pin: 'P12', kind: 'lamp' },
      { id: 'pump', label: 'Pump (relay 1)', icon: 'droplets', pin: 'P13', kind: 'pump' },
    ],
    decide: (s, th) => ({
      fan: { on: s.temp > th.temp, detail: s.temp > th.temp ? 'LED 26 ON' : 'LED 26 OFF' },
      window: { on: s.rh > th.rh, detail: s.rh > th.rh ? 'Angle 90° (open)' : 'Angle 0° (closed)' },
      lamp: { on: s.par < th.par, detail: s.par < th.par ? 'Relay 2 ON' : 'Relay 2 OFF' },
      pump: { on: s.moisture < th.moisture, detail: s.moisture < th.moisture ? 'Relay 1 ON' : 'Relay 1 OFF' },
    }),
    effects: (a) => ({
      temp: a.fan?.on ? -0.9 : 0,
      rh: a.window?.on ? -2.6 : 0,
      par: a.lamp?.on ? 24 : 0,
      moisture: a.pump?.on ? 24 : 0,
    }),
    print: (s, a, i) => [
      `Iteration: ${i}`,
      `Temp: ${f1(s.temp)} F   RH: ${Math.round(s.rh)} %`,
      `PAR: ${Math.round(s.par)}   Moisture: ${Math.round(s.moisture)}`,
      `<span class="t-warn">Fan ${a.fan.on ? 'ON' : 'OFF'} · Window ${a.window.on ? 'OPEN' : 'CLOSED'} · Lamp ${a.lamp.on ? 'ON' : 'OFF'} · Pump ${a.pump.on ? 'ON' : 'OFF'}</span>`,
    ],
  },
};

export function stepSensors(
  cfg: SimConfig,
  values: Record<string, number>,
  actuators: Record<string, ActuatorState>,
  t: number,
): Record<string, number> {
  const fx = cfg.effects(actuators);
  const next: Record<string, number> = {};
  for (const s of cfg.sensors) {
    const v = values[s.id] + s.drift(t, values[s.id]) + (fx[s.id] ?? 0);
    next[s.id] = clamp(v, s.min, s.max);
  }
  return next;
}
