export const calculators = [
  { id: 'divider', path: 'electronics/voltage-divider', title: 'Voltage Divider Calculator', image: 'voltage-divider', alt: 'Voltage divider circuit with two resistors in series', intro: 'Find a resistor pair from an E-series or the resistors you have on hand.' },
  { id: 'drop', path: 'electronics/voltage-drop', title: 'Voltage Drop Calculator', intro: 'Calculate voltage drop and power dissipation along a wire.' },
  { id: 'buck', path: 'electronics/dc-dc/buck', title: 'Buck Converter Power Stage Calculator', image: 'buck', alt: 'Buck converter circuit', reference: 'https://www.ti.com/lit/an/slva477b/slva477b.pdf', document: 'SLVA477B' },
  { id: 'boost', path: 'electronics/dc-dc/boost', title: 'Boost Converter Power Stage Calculator', image: 'boost', alt: 'Boost converter circuit', reference: 'https://www.ti.com/lit/an/slva372c/slva372c.pdf', document: 'SLVA372C' },
] as const;

export type CalculatorId = typeof calculators[number]['id'];
