<script lang="ts">
	import AlertsSheet from '$lib/AlertsSheet.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Hall Family NYC 2026!</title>
</svelte:head>

{@render children()}

<AlertsSheet />
