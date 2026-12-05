<script lang="ts">
  import Field from './Field.svelte';
  import { bestPair, resistorValues, series, voltage } from './divider';
  import { format, message, number, parse, readResistors } from './math';

  let fields = $state({
    min: readResistance('10 kohm'),
    max: readResistance('1 Mohm'),
    input: parse('12 V', 'V'),
    target: parse('3.3 V', 'V'),
  });
  let selected = $state<number | 'custom'>(24);
  let custom = $state('');
  let manual = $state<Partial<Record<'r1' | 'r2', string>>>({});

  const allowed = $derived.by(() => {
    try {
      if (selected === 'custom') return { text: custom, values: readResistors(custom) };
      if (fields.min.error || fields.max.error) return { text: '' };

      const values = resistorValues(selected, number(fields.min), number(fields.max));
      return { values, text: `[${values.map((value) => format(value, 'ohm')).join(', ')}]` };
    } catch (error) {
      return { text: selected === 'custom' ? custom : '', error: message(error) };
    }
  });
  const pair = $derived(allowed.values && !fields.input.error && !fields.target.error
    ? bestPair(allowed.values, number(fields.input), number(fields.target))
    : undefined);
  const r1 = $derived(resistor(manual.r1, pair?.r1));
  const r2 = $derived(resistor(manual.r2, pair?.r2));
  const actual = $derived(fields.input.error || r1.value === undefined || r2.value === undefined
    ? '—'
    : format(voltage(number(r1), number(r2), number(fields.input)), 'V', 4));

  function readResistance(text: string) {
    const field = parse(text, 'ohm');
    return number(field) <= 0 ? { text, unit: 'ohm', error: 'Enter a positive resistance.' } : field;
  }

  function resistor(text?: string, suggested?: number) {
    if (text !== undefined) return readResistance(text);
    return suggested === undefined ? { text: '', unit: 'ohm' } : readResistance(format(suggested, 'ohm', 8));
  }

  function update(name: keyof typeof fields, text: string) {
    const range = name === 'min' || name === 'max';
    fields[name] = range ? readResistance(text) : parse(text, 'V');
    if (!range || selected !== 'custom') manual = {};
  }

  function selectSeries(choice: number) {
    selected = choice;
    manual = {};
  }

  function setList(text: string) {
    selected = 'custom';
    custom = text;
    manual = {};
  }
</script>

<section>
  <h2>Allowed resistors</h2>
  <Field name="min" label="Minimum resistance" {...fields.min} update={(text) => update('min', text)} />
  <Field name="max" label="Maximum resistance" {...fields.max}
    error={fields.max.error || (selected !== 'custom' ? allowed.error : undefined)} update={(text) => update('max', text)} />
  <div class="series" role="group" aria-label="E-series">
    {#each series as choice}
      <button type="button" aria-pressed={selected === choice} onclick={() => selectSeries(choice)}>E{choice}</button>
    {/each}
  </div>
  <Field name="resistors" label="Resistor values" rows={5} text={allowed.text}
    error={selected === 'custom' ? allowed.error : undefined} update={setList} />
</section>

<section>
  <h2>Divider parameters</h2>
  <Field name="input" label="Input voltage" {...fields.input} update={(text) => update('input', text)} />
  <Field name="target" label="Target voltage" {...fields.target} update={(text) => update('target', text)} />
  <Field name="r1" label="R1 (top resistor)" {...r1} update={(text) => manual.r1 = text} />
  <Field name="r2" label="R2 (bottom resistor)" {...r2} update={(text) => manual.r2 = text} />
  <p><label>Output voltage: <output>{actual}</output></label></p>
</section>

<style>
  .series { display: flex; flex-wrap: wrap; gap: .5em; margin-bottom: .75em; }
  button {
    padding: .2em .75em;
    font: inherit;
    cursor: pointer;
    color: inherit;
    background: var(--site-control);
    border: 1px solid var(--site-border);
  }
  button[aria-pressed="true"] {
    background: var(--site-link);
    border-color: var(--site-link);
    color: var(--site-paper);
  }
</style>
