<script lang="ts">
  import Field from './Field.svelte';
  import { bestPair, resistorValues, series, voltage } from './divider';
  import { format, message, number, parse, readResistors } from './math';

  let fields = $state({
    min: parse('10 kohm', 'ohm'),
    max: parse('1 Mohm', 'ohm'),
    input: parse('12 V', 'V'),
    output: parse('3.3 V', 'V'),
    r1: parse('240 kohm', 'ohm'),
    r2: parse('91 kohm', 'ohm'),
  });

  let selected = $state<number | 'custom'>(24);
  let resistorText = $state(listText(resistorValues(24, 1e4, 1e6)));
  let resistors = $state(resistorValues(24, 1e4, 1e6));
  let resistorError = $state('');
  let rangeError = $state('');

  function listText(values: number[]) {
    return `[${values.map((value) => format(value, 'ohm')).join(', ')}]`;
  }

  function selectSeries(choice: number) {
    selected = choice;
    rangeError = '';
    if (fields.min.error || fields.max.error) return;
    try {
      resistors = resistorValues(choice, number(fields.min), number(fields.max));
      resistorText = listText(resistors);
      resistorError = '';
      choosePair();
    } catch (error) {
      rangeError = message(error);
    }
  }

  function setList(text: string) {
    selected = 'custom';
    resistorText = text;
    rangeError = '';
    try {
      resistors = readResistors(text);
      resistorError = '';
      choosePair();
    } catch (error) {
      resistorError = message(error);
    }
  }

  function choosePair() {
    const { input, output } = fields;
    if (input.error || output.error || resistorError || rangeError) return;
    const { r1, r2 } = bestPair(resistors, number(input), number(output));
    fields.r1 = parse(format(r1, 'ohm', 8), 'ohm');
    fields.r2 = parse(format(r2, 'ohm', 8), 'ohm');
  }

  function update(name: keyof typeof fields, text: string) {
    fields[name] = parse(text, fields[name].unit);
    if (name === 'min' || name === 'max') {
      if (typeof selected === 'number') selectSeries(selected);
      return;
    }
    if (name === 'input' || name === 'output') {
      choosePair();
      return;
    }
    const { input, r1, r2 } = fields;
    if (input.error || r1.error || r2.error || number(r1) <= 0 || number(r2) <= 0) return;
    fields.output = parse(format(voltage(number(r1), number(r2), number(input)), 'V'), 'V');
  }
</script>

<section>
  <h2>Allowed resistors</h2>
  <Field name="min" label="Minimum resistance" {...fields.min} update={(text) => update('min', text)} />
  <Field name="max" label="Maximum resistance" {...fields.max} error={fields.max.error || rangeError} update={(text) => update('max', text)} />
  <div class="series" role="group" aria-label="E-series">
    {#each series as choice}
      <button type="button" aria-pressed={selected === choice} onclick={() => selectSeries(choice)}>E{choice}</button>
    {/each}
  </div>
  <Field name="resistors" label="Resistor values" rows={5} text={resistorText} error={resistorError} update={setList} />
</section>

<section>
  <h2>Divider parameters</h2>
  <Field name="input" label="Input voltage" {...fields.input} update={(text) => update('input', text)} />
  <Field name="output" label="Output voltage" {...fields.output} update={(text) => update('output', text)} />
  <Field name="r1" label="R1 (top resistor)" {...fields.r1} update={(text) => update('r1', text)} />
  <Field name="r2" label="R2 (bottom resistor)" {...fields.r2} update={(text) => update('r2', text)} />
</section>

<style>
  .series { display: flex; flex-wrap: wrap; gap: .5em; margin-bottom: .75em; }
  button { padding: .2em .75em; font: inherit; cursor: pointer; }
  button[aria-pressed="true"] { background: #3972a5; color: white; }
</style>
