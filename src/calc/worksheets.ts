type Input = {
  name: string;
  label: string;
  unit: string;
  initial: string;
  help?: string;
};

type Result = { label: string; equation: string; help?: string };
export type Section = { title: string; inputs?: Input[]; results?: Result[] };

const resistance = 'resistivity * length / (pi * (diameter / 2)^2)';

export const drop: Section[] = [
  { title: 'Wire characteristics', inputs: [
    { name: 'diameter', label: 'Wire diameter', unit: 'mm', initial: '1 mm' },
    { name: 'length', label: 'Wire length', unit: 'm', initial: '1 m' },
    { name: 'resistivity', label: 'Material resistivity', unit: 'ohm*m', initial: '1.72e-8 ohm*m', help: 'The default is for copper.' },
    { name: 'current', label: 'Current draw', unit: 'A', initial: '1 A' },
  ] },
  { title: 'Results', results: [
    { label: 'Wire resistance', equation: resistance },
    { label: 'Voltage drop', equation: `(${resistance}) * current` },
    { label: 'Power dissipation', equation: `(${resistance}) * current^2` },
  ] },
];

export function converter(kind: 'buck' | 'boost'): Section[] {
  const types = {
    buck: {
      input: { name: 'v_in', label: 'Maximum input voltage', unit: 'V', initial: '12 V' },
      output: '3.3 V', efficiency: '0.9',
      duty: 'v_out / (v_in * eff)',
      ripple: '(v_in - v_out) * duty / (freq * inductance)',
      switching: 'ripple / 2 + max_i_out',
      estimatedRipple: 'ripple_factor * max_i_out',
      suggestedInductor: 'v_out * (typ_v_in - v_out) / (estimated * freq * typ_v_in)',
    },
    boost: {
      input: { name: 'v_in', label: 'Minimum input voltage', unit: 'V', initial: '5 V' },
      output: '12 V', efficiency: '0.8',
      duty: '1 - v_in * eff / v_out',
      ripple: 'v_in * duty / (freq * inductance)',
      switching: 'ripple / 2 + max_i_out / (1 - duty)',
      estimatedRipple: 'ripple_factor * max_i_out * (v_out / typ_v_in)',
      suggestedInductor: 'typ_v_in * (v_out - typ_v_in) / (estimated * freq * v_out)',
    },
  };
  const { input, output, efficiency, duty, ripple, switching, estimatedRipple, suggestedInductor } = types[kind];
  const withDuty = (equation: string) => equation.replace(/\bduty\b/g, `(${duty})`);

  return [
    { title: 'Duty cycle', inputs: [
      input,
      { name: 'v_out', label: 'Output voltage', unit: 'V', initial: output },
      { name: 'eff', label: 'Estimated efficiency', unit: '', initial: efficiency },
    ], results: [{ label: 'Duty cycle', equation: duty }] },
    { title: 'Inductor ripple current', inputs: [
      { name: 'freq', label: 'Minimum switching frequency', unit: 'Hz', initial: '100 kHz' },
      { name: 'inductance', label: 'Inductor value', unit: 'H', initial: '33 uH' },
    ], results: [{ label: 'Inductor ripple current', equation: withDuty(ripple) }] },
    { title: 'Maximum switch current', inputs: [
      { name: 'max_i_out', label: 'Maximum output current', unit: 'A', initial: '2 A' },
    ], results: [{ label: 'Maximum switching current', equation: withDuty(switching.replace('ripple', `(${ripple})`)) }] },
    { title: 'Inductor selection', inputs: [
      { name: 'typ_v_in', label: 'Typical input voltage', unit: 'V', initial: '8.4 V' },
      { name: 'ripple_factor', label: 'Ripple current factor', unit: '', initial: '0.3', help: 'A typical estimate is 0.2 to 0.4.' },
    ], results: [
      { label: 'Suggested inductor value', equation: suggestedInductor.replace('estimated', `(${estimatedRipple})`) },
      { label: 'Estimated inductor ripple current', equation: estimatedRipple },
    ] },
    { title: 'Rectifier diode selection', inputs: [
      { name: 'diode_vf', label: 'Diode forward voltage', unit: 'V', initial: '200 mV' },
    ], results: [
      { label: 'Diode forward current', equation: withDuty('max_i_out * (1 - duty)') },
      { label: 'Diode power dissipation', equation: 'max_i_out * diode_vf' },
    ] },
  ];
}
