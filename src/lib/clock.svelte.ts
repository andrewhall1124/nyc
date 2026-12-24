import { onMount } from 'svelte';

/** The current time, starting from the server's clock and then kept live. */
export function createClock(getServerNow: () => number) {
	let clientNow = $state<number>();

	onMount(() => {
		const updateNow = () => (clientNow = Date.now());
		updateNow();
		const timer = setInterval(updateNow, 10_000);
		// Phones pause timers in the background, so catch up when the page is shown again.
		document.addEventListener('visibilitychange', updateNow);
		return () => {
			clearInterval(timer);
			document.removeEventListener('visibilitychange', updateNow);
		};
	});

	return {
		get now() {
			return clientNow ?? getServerNow();
		}
	};
}
