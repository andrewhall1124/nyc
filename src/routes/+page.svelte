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
	<div class="title">Hall Family NYC 2026!</div>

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
