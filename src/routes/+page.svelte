<script lang="ts">
	import { onMount } from 'svelte';
	import { days } from '$lib/itinerary';
	import PlaceText from '$lib/PlaceText.svelte';

	let today = $state('');

	onMount(() => {
		today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
		document.getElementById(today)?.scrollIntoView();
	});
</script>

{#snippet itemList(items: (typeof days)[number]['items'])}
	<ul>
		{#each items as item, i (i)}
			<li>
				{item.time ? `${item.time} — ` : ''}<PlaceText text={item.text} places={item.places} />
			</li>
		{/each}
	</ul>
{/snippet}

<div class="page">
	{#each days as day (day.date)}
		<div id={day.date} class="section">
			<div class="title">
				{day.weekday}, {day.label}{day.note ? ` (${day.note})` : ''}
				{#if day.date === today}
					<span class="text-green-700"> — Today</span>
				{/if}
			</div>
			<div>{day.title}</div>
			{@render itemList(day.items)}
			{#if day.optional}
				<div class="italic">Optional</div>
				{@render itemList(day.optional)}
			{/if}
		</div>
	{/each}
</div>

<style>
	.title {
		font-weight: bold;
	}

	.page {
		padding: 1rem;
	}

	.section + .section {
		margin-top: 1.5rem;
	}
</style>
