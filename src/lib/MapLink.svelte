<script lang="ts">
	import { buildMapsUrl } from '$lib/maps';

	let { query, name }: { query: string; name: string } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external map URL -->
<a href={buildMapsUrl(query)} target="_blank" rel="noopener" aria-label="Map for {name}">Map</a>

<style>
	a {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: flex-end;
		min-width: 44px;
		min-height: 44px;
		font-size: 14px;
		font-weight: 600;
	}
</style>
