/// <reference types="@sveltejs/kit" />
/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import type { Alert } from '$lib/alerts';

const worker = self as unknown as ServiceWorkerGlobalScope;

worker.addEventListener('install', () => worker.skipWaiting());
worker.addEventListener('activate', (event) => event.waitUntil(worker.clients.claim()));

worker.addEventListener('push', (event) => {
	const alert: Alert = event.data?.json();
	event.waitUntil(
		worker.registration.showNotification(alert.title, {
			body: alert.body,
			tag: alert.id,
			icon: '/icon-192.png',
			badge: '/badge-96.png',
			data: { url: alert.url }
		})
	);
});

worker.addEventListener('notificationclick', (event) => {
	event.notification.close();
	const url: string = event.notification.data.url;
	event.waitUntil(
		worker.clients.matchAll({ type: 'window' }).then(async ([client]) => {
			if (!client) return worker.clients.openWindow(url);
			await client.focus();
			return client.navigate(url);
		})
	);
});
