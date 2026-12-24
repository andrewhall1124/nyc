<script lang="ts">
	import type { Item } from '$lib/itinerary';
	import MapLink from '$lib/MapLink.svelte';

	let { item, isCurrent = false }: { item: Item; isCurrent?: boolean } = $props();
</script>

<li class={[item.kind, { current: isCurrent }]}>
	<div>
		{#if item.time || isCurrent}
			<div class="time">{item.time}{isCurrent ? ' (now)' : ''}</div>
		{/if}
		<div class="text">{item.text}</div>
		{#if item.address}<div class="address">{item.address}</div>{/if}
	</div>
	{#if item.mapQuery}
		<MapLink query={item.mapQuery} name={item.text} />
	{/if}
</li>

<style>
	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 60px;
		padding: 8px 14px;
		border-radius: 10px;
	}

	.food {
		background: var(--food-soft);
		color: var(--food);
	}

	.sight {
		background: var(--sight-soft);
		color: var(--sight);
	}

	.show {
		background: var(--show-soft);
		color: var(--show);
	}

	.family {
		background: var(--family-soft);
		color: var(--family);
	}

	.current {
		box-shadow: inset 0 0 0 2px currentColor;
	}

	.time,
	.address {
		font-size: 14px;
	}

	.text {
		font-weight: 600;
		line-height: 1.3;
	}

	@media (min-width: 1000px) {
		li {
			display: block;
			min-height: 0;
			padding: 9px 10px;
		}

		li :global(a) {
			justify-content: flex-start;
			min-height: 28px;
		}

		.time,
		.address {
			font-size: 13px;
		}

		.text {
			font-size: 14px;
		}
	}
</style>
