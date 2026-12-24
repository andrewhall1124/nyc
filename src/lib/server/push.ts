import { setTimeout as wait } from 'node:timers/promises';
import { sendNotification, WebPushError, type PushSubscription } from 'web-push';
import { scheduledAlerts, type Alert } from '$lib/alerts';
import { getStore, saveStore } from './store';

const MINUTE = 60_000;
const CHECK_EVERY = 20_000;
/** An alert missed during a restart is still sent if it's at most this late. */
const LATE_LIMIT = 15 * MINUTE;
/** Google can take a while to recognise a new phone, so even "gone" is retried before we believe it. */
const RETRY_DELAYS = [3_000, 10_000, 30_000];
const SUBJECT = 'https://nyc.andrewmhall.com';

async function sendToPhone(subscription: PushSubscription, alert: Alert, attempt = 0) {
	try {
		await sendNotification(subscription, JSON.stringify(alert), {
			vapidDetails: { subject: SUBJECT, ...getStore().keys },
			TTL: 45 * 60,
			urgency: 'high',
			timeout: 10_000
		});
	} catch (error) {
		const status = error instanceof WebPushError ? error.statusCode : undefined;
		if (attempt < RETRY_DELAYS.length) {
			await wait(RETRY_DELAYS[attempt]);
			await sendToPhone(subscription, alert, attempt + 1);
		} else if (status === 404 || status === 410) {
			console.log(`Dropping a phone: its push service answered ${status}`);
			removeSubscription(subscription.endpoint);
		} else {
			console.error(`Could not send ${alert.id}:`, status ?? error);
		}
	}
}

export function addSubscription(subscription: PushSubscription) {
	const store = getStore();
	if (store.subscriptions.some(({ endpoint }) => endpoint === subscription.endpoint)) return;
	store.subscriptions.push(subscription);
	saveStore();
	// Not awaited, so nobody watches a spinner through the retries.
	void sendToPhone(subscription, {
		id: 'welcome',
		title: 'Alerts are on',
		body: "You'll get each day's plan in the morning and a heads-up 1 hour before timed plans.",
		url: '/'
	});
}

export function removeSubscription(endpoint: string) {
	const store = getStore();
	store.subscriptions = store.subscriptions.filter((saved) => saved.endpoint !== endpoint);
	saveStore();
}

async function sendDueAlerts() {
	const now = Date.now();
	const store = getStore();
	const due = scheduledAlerts.filter(
		({ id, sendAt }) => sendAt <= now && now - sendAt < LATE_LIMIT && !store.sentIds.includes(id)
	);
	if (!due.length) return;

	// Mark first: a restart mid-send should skip an alert rather than repeat it.
	store.sentIds.push(...due.map(({ id }) => id));
	saveStore();
	for (const alert of due) {
		console.log(`Sending ${alert.id} to ${store.subscriptions.length} phones`);
		await Promise.all(store.subscriptions.map((phone) => sendToPhone(phone, alert)));
	}
}

export function startAlerts() {
	const check = () => sendDueAlerts().catch((error) => console.error('Alert check failed:', error));
	check();
	setInterval(check, CHECK_EVERY);
}
