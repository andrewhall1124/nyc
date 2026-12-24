<script lang="ts">
	import MapLink from '$lib/MapLink.svelte';
	import { splitSegments, type MapPlace } from '$lib/maps';

	let { text, places = [] }: { text: string; places?: MapPlace[] } = $props();
</script>

{#each splitSegments(text, places) as segment, i (i)}{#if segment.place}<MapLink
			label={segment.text}
			query={segment.place.query}
		/>{:else}{segment.text}{/if}{/each}
