<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<svelte:head>
	<title>NYC Trip</title>
</svelte:head>

<div class="flex gap-4 border-b p-4">
	<a href={resolve('/')}>NYC Trip</a>
	<a href="https://andrewmhall.com">andrewmhall.com</a>
</div>
<div>
	{@render children()}
</div>
