<script lang="ts">
  import Field from './Field.svelte';
  import { parse, result, type Field as Value } from './math';
  import { converter, drop } from './worksheets';

  let { kind }: { kind: 'buck' | 'boost' | 'drop' } = $props();
  const sections = $derived(kind === 'drop' ? drop : converter(kind));
  const defaults = $derived(Object.fromEntries(
    sections.flatMap(({ inputs = [] }) => inputs.map(({ name, unit, initial }) => [name, parse(initial, unit)])),
  ));
  let edits: Record<string, Value> = $state({});
  const fields = $derived({ ...defaults, ...edits });
</script>

{#each sections as { title, inputs = [], results = [] }}
  <section>
    <h2>{title}</h2>
    {#each inputs as { name, label, help, unit }}
      <Field {name} {label} {help} {...fields[name]} update={(text) => edits[name] = parse(text, unit)} />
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
