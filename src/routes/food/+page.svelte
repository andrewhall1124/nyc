<script lang="ts">
	import MapLink from '$lib/MapLink.svelte';
	import { buildMapQuery, neighborhoods, restaurants } from '$lib/food';

	let neighborhood = $state('');

	let filtered = $derived(
		restaurants
			.map((restaurant) => ({
				...restaurant,
				locations: restaurant.locations.filter(
					(location) => !neighborhood || location.neighborhood === neighborhood
				)
			}))
			.filter((restaurant) => restaurant.locations.length > 0)
	);
</script>

<svelte:head>
	<title>Food — Hall Family NYC 2026!</title>
</svelte:head>

<div class="page">
	<div class="title">Andrew and Summer's Favorites</div>

	<label class="mt-2 block">
		Neighborhood:
		<select bind:value={neighborhood}>
			<option value="">All</option>
			{#each neighborhoods as option (option)}
				<option value={option}>{option}</option>
			{/each}
		</select>
	</label>

	<ul>
		{#each filtered as restaurant (restaurant.name)}
			<li>
				{restaurant.name} — {restaurant.kind}
				<ul>
					{#each restaurant.locations as location (location.address)}
						<li>
							{location.neighborhood} —
							<MapLink label={location.address} query={buildMapQuery(restaurant, location)} />
						</li>
					{/each}
				</ul>
			</li>
		{/each}
	</ul>
</div>

<style>
	.title {
		font-weight: bold;
	}

	.page {
		padding: 1rem;
	}
</style>
