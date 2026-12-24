<script lang="ts">
	import { resolve } from '$app/paths';
	import { phoneAlerts } from '$lib/phone-alerts.svelte';

	let { children } = $props();
</script>

<div class="shell">
	<header>
		<h1><a href={resolve('/welcome')}>Hall Family NYC 2026!</a></h1>
		{#if phoneAlerts.status === 'on'}
			<button aria-label="Alerts are on" onclick={() => (phoneAlerts.isSheetOpen = true)}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M6 16V10.5a6 6 0 0 1 12 0V16l1.5 2h-15zM10 21h4M12 4.5V3" />
				</svg>
			</button>
		{/if}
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
		align-items: center;
		gap: 8px;
		margin-bottom: 14px;
	}

	h1 {
		flex: 1;
		/* Leaves room for the bell on the narrowest phones. */
		font-size: min(27px, 7.2vw);
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	h1 a {
		text-decoration: none;
	}

	button {
		display: grid;
		width: 44px;
		height: 44px;
		padding: 0;
		place-items: center;
		border-radius: 50%;
		background: var(--red-soft);
		color: var(--red-dark);
	}

	svg {
		width: 24px;
		height: 24px;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 2;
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
