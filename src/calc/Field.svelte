<script lang="ts">
  let { name, label, help, text, error, rows, update }: {
    name: string;
    label: string;
    help?: string;
    text: string;
    error?: string;
    rows?: number;
    update: (text: string) => void;
  } = $props();

  const id = $props.id();
  const describedBy = $derived(help || error ? `${id}-hint` : undefined);
</script>

<div class="field">
  <label for={id}>{label}</label>
  {#if rows}
    <textarea {id} {name} {rows} bind:value={() => text, update} aria-describedby={describedBy}
      aria-invalid={!!error}></textarea>
  {:else}
    <input {id} {name} bind:value={() => text, update} aria-describedby={describedBy} aria-invalid={!!error}
      autocomplete="off" spellcheck={false}>
  {/if}
  {#if help || error}<small id={`${id}-hint`} class:error>{error || help}</small>{/if}
</div>

<style>
  .field { display: grid; gap: .25rem; margin-bottom: .75rem; }
  input, textarea {
    box-sizing: border-box;
    width: 100%;
    padding: .35em .5em;
    font: inherit;
    color: inherit;
    background: var(--site-field);
    border: 1px solid var(--site-border);
  }
  .error { color: var(--site-error); }
  [aria-invalid="true"] { border-color: var(--site-error); }
</style>
