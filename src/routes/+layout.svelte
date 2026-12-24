<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Hall Family NYC 2026!</title>
</svelte:head>

<div>
	{@render children()}
</div>
