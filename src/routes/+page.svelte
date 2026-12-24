<script lang="ts">
	import { onMount } from 'svelte';
	import { days } from '$lib/itinerary';

	let today = $state('');

	onMount(() => {
		today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
		document.getElementById(today)?.scrollIntoView();
	});
</script>

<div class="page">
	<div class="title">NYC Trip</div>
	<div>December 23–29, 2026</div>

	<div class="mt-2 flex flex-wrap gap-x-4">
		{#each days as day (day.date)}
			<a href="#{day.date}">{day.label}</a>
		{/each}
	</div>

	{#each days as day (day.date)}
		<div id={day.date} class="section">
			<div class="title">
				{day.weekday}, {day.label}{day.note ? ` (${day.note})` : ''}
				{#if day.date === today}
					<span class="text-green-700"> — Today</span>
				{/if}
			</div>
			<div>{day.title}</div>
			<ul>
				{#each day.items as item, i (i)}
					<li>
						{item.time ? `${item.time} — ${item.text}` : item.text}
					</li>
				{/each}
			</ul>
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

	.section {
		margin-top: 1.5rem;
	}
</style>
