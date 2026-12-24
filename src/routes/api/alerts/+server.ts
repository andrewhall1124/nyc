import { error, json } from '@sveltejs/kit';
import type { PushSubscription } from 'web-push';
import { addSubscription, removeSubscription } from '$lib/server/push';
import { getStore } from '$lib/server/store';

const MAX_PHONES = 100;
// Apple, Chrome, Firefox and Edge. The server posts to these addresses, so accept no others.
const PUSH_HOSTS = [
	/\.push\.apple\.com$/,
	/^fcm\.googleapis\.com$/,
	/\.push\.services\.mozilla\.com$/,
	/\.notify\.windows\.com$/
];

function isPushEndpoint(endpoint: unknown): endpoint is string {
	if (typeof endpoint !== 'string' || endpoint.length > 1000 || !URL.canParse(endpoint))
		return false;
	const { protocol, hostname, port } = new URL(endpoint);
	return protocol === 'https:' && !port && PUSH_HOSTS.some((host) => host.test(hostname));
}

function isKey(key: unknown, bytes: number): key is string {
	return (
		typeof key === 'string' && key.length < 200 && Buffer.from(key, 'base64url').length === bytes
	);
}

export function GET() {
	return json({ publicKey: getStore().keys.publicKey });
}

export async function POST({ request }) {
	const body: PushSubscription | null = await request.json().catch(() => null);
	const { p256dh, auth } = body?.keys ?? {};
	if (!isPushEndpoint(body?.endpoint) || !isKey(p256dh, 65) || !isKey(auth, 16)) {
		error(400, 'Not a push subscription');
	}
	if (getStore().subscriptions.length >= MAX_PHONES) error(503, 'Too many phones signed up');
	addSubscription({ endpoint: body.endpoint, keys: { p256dh, auth } });
	return new Response(null, { status: 204 });
}

export async function DELETE({ request }) {
	const body: { endpoint?: unknown } | null = await request.json().catch(() => null);
	if (!isPushEndpoint(body?.endpoint)) error(400, 'Not a push subscription');
	removeSubscription(body.endpoint);
	return new Response(null, { status: 204 });
}
