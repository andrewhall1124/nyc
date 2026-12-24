<script lang="ts">
	import { onMount } from 'svelte';
	import {
		checkAlerts,
		isHomeScreenApp,
		phoneAlerts,
		turnOffAlerts,
		turnOnAlerts
	} from '$lib/phone-alerts.svelte';

	/** Long enough to see the page before being asked. */
	const ASK_DELAY = 1200;

	let dialog: HTMLDialogElement;
	let heading: HTMLHeadingElement;
	let askedKey = '';

	let status = $derived(phoneAlerts.status);

	// Storage throws when a browser blocks it.
	function hasAsked() {
		try {
			return localStorage.getItem(askedKey) !== null;
		} catch {
			return false;
		}
	}

	function handleClose() {
		phoneAlerts.isSheetOpen = false;
		try {
			localStorage.setItem(askedKey, '1');
		} catch {
			// Then they're asked again next time.
		}
	}

	async function handleTurnOff() {
		await turnOffAlerts();
		if (!phoneAlerts.hasFailed) dialog.close();
	}

	$effect(() => {
		if (phoneAlerts.isSheetOpen && !dialog.open) {
			dialog.showModal();
			heading.focus();
		}
	});

	onMount(() => {
		// Someone who followed the Home Screen steps still needs asking once inside the app.
		askedKey = isHomeScreenApp() ? 'alerts-asked-in-app' : 'alerts-asked';
		checkAlerts();
		const timer = setTimeout(() => {
			if (!hasAsked() && (status === 'off' || status === 'install')) phoneAlerts.isSheetOpen = true;
		}, ASK_DELAY);
		return () => clearTimeout(timer);
	});
</script>

<dialog bind:this={dialog} onclose={handleClose} aria-labelledby="alerts-title">
	<div class="body" aria-live="polite">
		<h2 id="alerts-title" tabindex="-1" bind:this={heading}>
			{status === 'on' ? 'Alerts are on!' : 'Get trip alerts'}
		</h2>

		{#if status === 'on'}
			<p>You'll hear from us each morning, and 1 hour before timed plans.</p>
		{:else if status === 'blocked'}
			<p>Notifications are blocked for this site. Allow them in your settings, then reopen it.</p>
		{:else}
			<p>Each day's plan in the morning, and a heads-up 1 hour before timed plans.</p>
		{/if}

		{#if status === 'install'}
			<p class="lead">On an iPhone, add the site to your Home Screen first:</p>
			<ol>
				<li>
					<span class="number">1</span>
					<span>
						Tap <b>Share</b>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d="M12 15V3.5M8 7l4-4 4 4M8.5 10.5H6v10h12v-10h-2.5" />
						</svg>
						<small>Don't see it? Tap ••• first.</small>
					</span>
				</li>
				<li>
					<span class="number">2</span>
					<span>
						Tap <b>Add to Home Screen</b>, then <b>Add</b>
						<small>You may need to scroll down.</small>
					</span>
				</li>
				<li>
					<span class="number">3</span>
					<span>Open <b>Hall NYC</b> from your Home Screen and tap <b>Turn on alerts</b></span>
					<img src="/icon-192.png" alt="" />
				</li>
			</ol>
		{/if}

		{#if phoneAlerts.hasFailed}
			<p class="failed">That didn't work. Check your connection and try again.</p>
		{/if}

		<div class="buttons">
			{#if status === 'off' || status === 'working'}
				<button class="main" onclick={turnOnAlerts} disabled={status === 'working'}
					>{status === 'working' ? 'One moment' : 'Turn on alerts'}</button
				>
				<button class="quiet" onclick={() => dialog.close()}>Not now</button>
			{:else}
				<button class="main" onclick={() => dialog.close()}
					>{status === 'on' ? 'Done' : 'Got it'}</button
				>
				{#if status === 'on'}
					<button class="quiet" onclick={handleTurnOff}>Turn off</button>
				{/if}
			{/if}
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: 100%;
		max-width: none;
		max-height: 92vh;
		max-height: 92svh;
		margin: auto 0 0;
		padding: 0;
		overflow: auto;
		border: 0;
		border-radius: 24px 24px 0 0;
		background: #fff;
		color: var(--ink);
	}

	dialog::backdrop {
		background: rgb(23 23 28 / 45%);
	}

	:global(html:has(dialog[open])) {
		overflow: hidden;
	}

	.body {
		padding: 26px 24px calc(24px + env(safe-area-inset-bottom));
	}

	h2 {
		margin-bottom: 6px;
		outline: none;
		font-size: 30px;
		line-height: 1.1;
		letter-spacing: -0.03em;
	}

	.lead {
		margin-top: 16px;
		font-weight: 700;
	}

	ol {
		display: grid;
		gap: 8px;
		margin: 10px 0 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 60px;
		padding: 10px 14px 10px 10px;
		border-radius: 14px;
		background: var(--red-soft);
		color: var(--red-dark);
		line-height: 1.3;
	}

	li > span:nth-child(2) {
		flex: 1;
	}

	.number {
		display: grid;
		flex: none;
		width: 36px;
		height: 36px;
		place-items: center;
		border-radius: 10px;
		background: var(--red);
		color: #fff;
		font-size: 19px;
		font-weight: 700;
	}

	small {
		display: block;
		font-size: 14px;
	}

	svg {
		width: 22px;
		height: 22px;
		vertical-align: -4px;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 2;
	}

	img {
		width: 44px;
		height: 44px;
		border-radius: 10px;
	}

	.failed {
		margin-top: 10px;
		color: var(--red);
		font-weight: 600;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 20px;
	}

	.buttons button {
		min-height: 54px;
		padding: 0 24px;
		border-radius: 27px;
		font-size: 18px;
		font-weight: 700;
	}

	.main {
		flex: 1 0 auto;
		background: var(--red);
		color: #fff;
	}

	.main:disabled {
		cursor: default;
	}

	.quiet {
		background: #f4f3f7;
		color: var(--ink);
	}

	@media (min-width: 600px) {
		dialog {
			width: 440px;
			margin: auto;
			border-radius: 24px;
		}
	}

	@media (max-width: 599px) and (prefers-reduced-motion: no-preference) {
		dialog[open] {
			animation: slide-up 0.3s ease-out;
		}
	}

	@keyframes slide-up {
		from {
			transform: translateY(100%);
		}
	}
</style>
