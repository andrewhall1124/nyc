<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();

	const pages = [
		{ name: 'Schedule', ref: resolve('/') },
		{ name: 'Food', ref: resolve('/food') }
	];
</script>

<div class="shell">
	<header>
		<h1><a href={resolve('/welcome')}>Hall Family NYC 2026!</a></h1>
		<nav>
			{#each pages as link (link.ref)}
				<a href={link.ref} aria-current={page.url.pathname === link.ref ? 'page' : undefined}
					>{link.name}</a
				>
			{/each}
		</nav>
	</header>
	<main>
		{@render children()}
	</main>
</div>

<style>
	.shell {
		max-width: 1320px;
		margin: 0 auto;
		padding: 20px 16px 40px;
	}

	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		margin-bottom: 14px;
	}

	h1 {
		font-size: 27px;
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	h1 a {
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: 4px;
	}

	nav a {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 18px;
		border-radius: 22px;
		font-weight: 600;
		text-decoration: none;
	}

	nav a[aria-current] {
		background: var(--red);
		color: #fff;
	}

	@media (min-width: 1000px) {
		.shell {
			padding: 36px 40px 56px;
		}

		header {
			margin-bottom: 22px;
		}

		h1 {
			font-size: 38px;
		}
	}
</style>
