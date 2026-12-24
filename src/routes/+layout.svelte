<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();

	const pages = [
		{ name: 'Schedule', ref: resolve('/') },
		{ name: 'Food', ref: resolve('/food') }
	];
</script>

<svelte:head>
	<title>Hall Family NYC 2026!</title>
</svelte:head>

<div class="px-4 pt-4 font-bold">Hall Family NYC 2026!</div>
<div class="flex gap-4 border-b p-4">
	{#each pages as link (link.ref)}
		<a
			href={link.ref}
			class={{ 'font-bold': page.url.pathname === link.ref }}
			aria-current={page.url.pathname === link.ref ? 'page' : undefined}>{link.name}</a
		>
	{/each}
</div>
<div>
	{@render children()}
</div>
