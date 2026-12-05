import {
  create, isMatrix, isUnit,
  cloneDependencies, isIntegerDependencies, isNegativeDependencies,
  isNumericDependencies, hasNumericValueDependencies, isPositiveDependencies,
  isZeroDependencies, isNaNDependencies, typeOfDependencies,
  numberDependencies, stringDependencies, unaryMinusDependencies,
  unaryPlusDependencies, absDependencies, addScalarDependencies,
  cbrtDependencies, ceilDependencies, cubeDependencies,
  expDependencies, expm1Dependencies, fixDependencies,
  floorDependencies, gcdDependencies, lcmDependencies,
  log10Dependencies, log2Dependencies, modDependencies,
  multiplyScalarDependencies, multiplyDependencies, nthRootDependencies,
  signDependencies, sqrtDependencies, squareDependencies,
  subtractDependencies, xgcdDependencies, formatDependencies,
  printDependencies, isPrimeDependencies, numericDependencies,
  divideScalarDependencies, powDependencies, roundDependencies,
  logDependencies, log1pDependencies, unitDependencies,
  acosDependencies, acoshDependencies, acotDependencies,
  acothDependencies, acscDependencies, acschDependencies,
  asecDependencies, asechDependencies, asinDependencies,
  asinhDependencies, atanDependencies, atan2Dependencies,
  atanhDependencies, cosDependencies, coshDependencies,
  cotDependencies, cothDependencies, cscDependencies,
  cschDependencies, secDependencies, sechDependencies,
  sinDependencies, sinhDependencies, tanDependencies,
  tanhDependencies, addDependencies, hypotDependencies,
  normDependencies, parseDependencies, compileDependencies,
  evaluateDependencies, parserDependencies, divideDependencies,
  eDependencies, phiDependencies, piDependencies, tauDependencies,
  equalDependencies, smallerDependencies, smallerEqDependencies,
  largerDependencies, largerEqDependencies,
} from 'mathjs';
import type { Unit } from 'mathjs';

const math = create({
  cloneDependencies, isIntegerDependencies, isNegativeDependencies,
  isNumericDependencies, hasNumericValueDependencies, isPositiveDependencies,
  isZeroDependencies, isNaNDependencies, typeOfDependencies,
  numberDependencies, stringDependencies, unaryMinusDependencies,
  unaryPlusDependencies, absDependencies, addScalarDependencies,
  cbrtDependencies, ceilDependencies, cubeDependencies,
  expDependencies, expm1Dependencies, fixDependencies,
  floorDependencies, gcdDependencies, lcmDependencies,
  log10Dependencies, log2Dependencies, modDependencies,
  multiplyScalarDependencies, multiplyDependencies, nthRootDependencies,
  signDependencies, sqrtDependencies, squareDependencies,
  subtractDependencies, xgcdDependencies, formatDependencies,
  printDependencies, isPrimeDependencies, numericDependencies,
  divideScalarDependencies, powDependencies, roundDependencies,
  logDependencies, log1pDependencies, unitDependencies,
  acosDependencies, acoshDependencies, acotDependencies,
  acothDependencies, acscDependencies, acschDependencies,
  asecDependencies, asechDependencies, asinDependencies,
  asinhDependencies, atanDependencies, atan2Dependencies,
  atanhDependencies, cosDependencies, coshDependencies,
  cotDependencies, cothDependencies, cscDependencies,
  cschDependencies, secDependencies, sechDependencies,
  sinDependencies, sinhDependencies, tanDependencies,
  tanhDependencies, addDependencies, hypotDependencies,
  normDependencies, parseDependencies, compileDependencies,
  evaluateDependencies, parserDependencies, divideDependencies,
  eDependencies, phiDependencies, piDependencies, tauDependencies,
  equalDependencies, smallerDependencies, smallerEqDependencies,
  largerDependencies, largerEqDependencies,
});

type Value = number | Unit;
export type Field = { text: string; unit: string; value?: Value; error?: string };

export function parse(text: string, unit: string): Field {
  try {
    if (!text.trim()) throw new Error('Enter a value.');
    const value: unknown = math.evaluate(text);
    if (!unit && typeof value === 'number' && Number.isFinite(value)) {
      return { text, unit, value };
    }
    if (unit && isUnit(value) && Number.isFinite(value.toNumber(unit))) {
      return { text, unit, value: value.to(unit) };
    }
    throw new Error(unit ? `Enter a value in ${unit}.` : 'Enter a number.');
  } catch (error) {
    return { text, unit, error: message(error) };
  }
}

export function readResistors(text: string): number[] {
  const value: unknown = math.evaluate(text.trim().startsWith('[') ? text : `[${text}]`);
  if (!isMatrix(value) || value.size().length !== 1) throw new Error('Enter a list of resistances.');
  const values = value.toArray().map((item) => isUnit(item) ? item.toNumber('ohm') : NaN);
  if (!values.length || values.some((item) => !Number.isFinite(item) || item <= 0)) {
    throw new Error('Enter positive resistances, e.g. 10 kohm, 33 kohm.');
  }
  return values;
}

export function number(field: Field) {
  return isUnit(field.value) ? field.value.toNumber(field.unit) : (field.value ?? NaN);
}

export function format(value: number, unit: string, precision = 3) {
  return unit ? math.unit(value, unit).format({ precision }) : math.format(value, { precision });
}

export function result(equation: string, fields: Record<string, Field>) {
  const scope = new Map(Object.entries(fields).flatMap(([key, { value }]) =>
    value === undefined ? [] : [[key, value] as const],
  ));
  try {
    const value: unknown = math.evaluate(equation, scope);
    if (typeof value === 'number' && Number.isFinite(value)) return math.format(value, { precision: 3 });
    if (isUnit(value) && Number.isFinite(value.value)) return math.unit(value.toString()).format({ precision: 3 });
  } catch {
    // The invalid input already carries the error.
  }
  return '—';
}

export function message(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
