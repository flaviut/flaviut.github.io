<script lang="ts">
  import Field from './Field.svelte';
  import { result, type Field as Value } from './math';
  import { checkVoltages, converter, drop, parseInput } from './worksheets';

  let { kind }: { kind: 'buck' | 'boost' | 'drop' } = $props();
  const sections = $derived(kind === 'drop' ? drop : converter(kind));
  const defaults = $derived(Object.fromEntries(
    sections.flatMap(({ inputs = [] }) => inputs.map((input) => [input.name, parseInput(input.initial, input)])),
  ));
  let edits: Record<string, Value> = $state({});
  const fields = $derived.by(() => {
    const values = { ...defaults, ...edits };
    if (kind !== 'drop') checkVoltages(kind, values);
    return values;
  });
</script>

{#each sections as { title, inputs = [], results = [] }}
  <section>
    <h2>{title}</h2>
    {#each inputs as input}
      <Field name={input.name} label={input.label} help={input.help} {...fields[input.name]}
        update={(text) => edits[input.name] = parseInput(text, input)} />
    {/each}
    {#if results.length}
      <dl>
        {#each results as { label, equation }}
          <dt>{label}</dt>
          <dd>{result(equation, fields)}</dd>
        {/each}
      </dl>
    {/if}
  </section>
{/each}

<style>
  dl { display: grid; grid-template-columns: 1fr auto; gap: .25em 1em; }
  dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
</style>
