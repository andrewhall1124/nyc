type Status =
	| 'checking'
	| 'unsupported'
	/** An iPhone, where only sites on the Home Screen may send notifications. */
	| 'install'
	/** An iPhone too old for notifications even from the Home Screen. */
	| 'outdated'
	| 'off'
	| 'working'
	| 'on'
	| 'blocked';

// Shared, so the first-visit sheet and the card on the schedule always agree.
export const phoneAlerts = $state<{ status: Status; hasFailed: boolean; isSheetOpen: boolean }>({
	status: 'checking',
	hasFailed: false,
	isSheetOpen: false
});

export function isHomeScreenApp() {
	return matchMedia('(display-mode: standalone)').matches;
}

function isAppleMobile() {
	// iPads say they're Macs, but no Mac has a touch screen.
	return (
		/iPhone|iPad|iPod/.test(navigator.userAgent) ||
		(navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)
	);
}

async function callApi(method: 'POST' | 'DELETE', body: unknown) {
	const response = await fetch('/api/alerts', {
		method,
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify(body)
	});
	if (!response.ok) throw new Error(`Alerts request failed: ${response.status}`);
}

export async function checkAlerts() {
	if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)) {
		if (!isAppleMobile()) phoneAlerts.status = 'unsupported';
		else phoneAlerts.status = isHomeScreenApp() ? 'outdated' : 'install';
		return;
	}
	if (Notification.permission === 'denied') {
		phoneAlerts.status = 'blocked';
		return;
	}
	try {
		const registration = await navigator.serviceWorker.getRegistration();
		const subscription = await registration?.pushManager.getSubscription();
		phoneAlerts.status = subscription ? 'on' : 'off';
		// Remind the server, in case it lost its list.
		if (subscription) await callApi('POST', subscription);
	} catch (error) {
		console.error(error);
		if (phoneAlerts.status === 'checking') phoneAlerts.status = 'off';
	}
}

export async function turnOnAlerts() {
	phoneAlerts.hasFailed = false;
	phoneAlerts.status = 'working';
	try {
		// Ask first: iPhones only allow it straight after a tap.
		const permission = await Notification.requestPermission();
		if (permission !== 'granted') {
			phoneAlerts.status = permission === 'denied' ? 'blocked' : 'off';
			return;
		}
		const { publicKey } = await (await fetch('/api/alerts')).json();
		const registration = await navigator.serviceWorker.ready;
		const subscription = await registration.pushManager.subscribe({
			userVisibleOnly: true,
			applicationServerKey: publicKey
		});
		try {
			await callApi('POST', subscription);
		} catch (error) {
			await subscription.unsubscribe();
			throw error;
		}
		phoneAlerts.status = 'on';
	} catch (error) {
		console.error(error);
		phoneAlerts.hasFailed = true;
		phoneAlerts.status = 'off';
	}
}

export async function turnOffAlerts() {
	phoneAlerts.hasFailed = false;
	phoneAlerts.status = 'working';
	try {
		const registration = await navigator.serviceWorker.ready;
		const subscription = await registration.pushManager.getSubscription();
		if (subscription) {
			await subscription.unsubscribe();
			// If this fails, the server drops the phone on its next send anyway.
			await callApi('DELETE', { endpoint: subscription.endpoint }).catch(console.error);
		}
		phoneAlerts.status = 'off';
	} catch (error) {
		console.error(error);
		phoneAlerts.hasFailed = true;
		phoneAlerts.status = 'on';
	}
}
