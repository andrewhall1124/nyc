<script lang="ts">
	import { buildAppleMapsUrl, buildGoogleMapsUrl } from '$lib/maps';

	let { label, query }: { label: string; query: string } = $props();

	let open = $state(false);
	let alignRight = $state(false);
	let container: HTMLSpanElement;

	function toggle(event: MouseEvent) {
		event.preventDefault();
		if (!open) {
			const rect = container.getBoundingClientRect();
			alignRight = rect.left + 200 > window.innerWidth;
		}
		open = !open;
	}

	function closeOnOutsideClick(event: MouseEvent) {
		if (open && !container.contains(event.target as Node)) open = false;
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape') open = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} onkeydown={closeOnEscape} />

<span class="relative" bind:this={container}>
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external map URL -->
	<a href={buildGoogleMapsUrl(query)} onclick={toggle} aria-expanded={open}>{label}</a>
	{#if open}
		<span
			class={[
				'absolute top-full z-10 mt-1 flex flex-col gap-1 border bg-white p-2 whitespace-nowrap shadow',
				alignRight ? 'right-0' : 'left-0'
			]}
		>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external map URL -->
			<a href={buildAppleMapsUrl(query)} target="_blank" rel="noopener">Open in Apple Maps</a>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external map URL -->
			<a href={buildGoogleMapsUrl(query)} target="_blank" rel="noopener">Open in Google Maps</a>
		</span>
	{/if}
</span>
