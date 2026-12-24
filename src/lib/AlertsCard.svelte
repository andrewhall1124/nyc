<script lang="ts">
	import { phoneAlerts, turnOffAlerts, turnOnAlerts } from '$lib/phone-alerts.svelte';

	let status = $derived(phoneAlerts.status);
</script>

{#if status !== 'checking' && status !== 'unsupported' && status !== 'outdated'}
	<section aria-live="polite">
		<div>
			<h2>{status === 'on' ? 'Alerts are on' : 'Get trip alerts'}</h2>
			<p>
				{#if status === 'blocked'}
					Notifications are blocked for this site. Allow them in your settings, then reopen it.
				{:else}
					Each day's plan in the morning, and a heads-up 1 hour before timed plans.
				{/if}
			</p>
			{#if phoneAlerts.hasFailed}
				<p class="failed">That didn't work. Check your connection and try again.</p>
			{/if}
		</div>
		{#if status === 'on'}
			<button class="quiet" onclick={turnOffAlerts}>Turn off</button>
		{:else if status === 'install'}
			<button onclick={() => (phoneAlerts.isSheetOpen = true)}>Show me how</button>
		{:else if status === 'off' || status === 'working'}
			<button onclick={turnOnAlerts} disabled={status === 'working'}
				>{status === 'working' ? 'One moment' : 'Turn on alerts'}</button
			>
		{/if}
	</section>
{/if}

<style>
	section {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px 24px;
		padding: 16px 18px;
		border-radius: 18px;
		background: #f4f3f7;
	}

	section > div {
		flex: 1 1 220px;
	}

	h2 {
		font-size: 18px;
		line-height: 1.3;
	}

	.failed {
		color: var(--red);
		font-weight: 600;
	}

	button {
		min-height: 48px;
		padding: 0 22px;
		border-radius: 24px;
		background: var(--red);
		color: #fff;
		font-weight: 700;
	}

	button:disabled {
		cursor: default;
	}

	.quiet {
		background: #fff;
		color: var(--ink);
		font-weight: 600;
	}

	@media (min-width: 1000px) {
		section {
			margin-top: 22px;
		}
	}
</style>
