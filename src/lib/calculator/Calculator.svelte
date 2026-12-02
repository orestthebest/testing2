<script>
	import { add } from './add.js';

	let zahl1 = $state(0);
	let zahl2 = $state(0);
	/** @type {number | null} */
	let ergebnis = $state(null);

function addieren() {
	ergebnis = add(Number(zahl1 ?? 0), Number(zahl2 ?? 0));
}
</script>

<div class="mx-auto mt-10 flex max-w-xs flex-col gap-3">
	<label class="flex flex-col">
		Zahl 1
		<input type="number" bind:value={zahl1} class="rounded" />
	</label>

	<label class="flex flex-col">
		Zahl 2
		<input type="number" bind:value={zahl2} class="rounded" />
	</label>

	<button type="button" onclick={addieren} class="rounded bg-blue-600 py-2 text-white">
		Addieren
	</button>

	{#if ergebnis !== null}
		<p data-testid="ergebnis">Ergebnis: {ergebnis}</p>
	{/if}
</div>