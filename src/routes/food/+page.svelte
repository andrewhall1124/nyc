<script lang="ts">
	import { buildMapQuery, neighborhoods, restaurants } from '$lib/food';
	import MapLink from '$lib/MapLink.svelte';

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

<h2>Andrew and Summer's Favorites</h2>

<div class="filters" role="group" aria-label="Neighborhood">
	{#each ['', ...neighborhoods] as option (option)}
		<button aria-pressed={neighborhood === option} onclick={() => (neighborhood = option)}
			>{option || 'All'}</button
		>
	{/each}
</div>

<div class="cards">
	{#each filtered as restaurant (restaurant.name)}
		<section>
			<div class="name">
				<h3>{restaurant.name}</h3>
				<div>{restaurant.kind}</div>
			</div>
			<ul>
				{#each restaurant.locations as location (location.address)}
					<li>
						<div>
							<b>{location.neighborhood}</b>
							<div class="address">{location.address}</div>
						</div>
						<MapLink
							query={buildMapQuery(restaurant, location)}
							name="{restaurant.name}, {location.neighborhood}"
						/>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style>
	h2 {
		font-size: 24px;
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: 14px 0;
	}

	.filters button {
		min-height: 44px;
		padding: 0 13px;
		border-radius: 10px;
		background: var(--food-soft);
		color: var(--food);
		font-size: 15px;
		font-weight: 600;
	}

	.filters button[aria-pressed='true'] {
		background: var(--food);
		color: #fff;
	}

	.cards {
		columns: 340px 3;
		column-gap: 20px;
	}

	section {
		break-inside: avoid;
		margin-bottom: 14px;
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 18px;
	}

	.name {
		padding: 14px 18px;
		background: var(--food-soft);
		color: var(--food);
	}

	h3 {
		font-size: 20px;
		line-height: 1.2;
	}

	ul {
		padding: 0 18px;
	}

	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 58px;
	}

	li + li {
		border-top: 1px solid var(--line);
	}

	.address {
		color: var(--muted);
		font-size: 14px;
	}

	@media (min-width: 1000px) {
		h2 {
			font-size: 30px;
		}

		.filters {
			margin: 22px 0;
		}

		section {
			margin-bottom: 20px;
		}
	}
</style>
