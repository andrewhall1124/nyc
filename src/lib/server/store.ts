import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { generateVAPIDKeys, type PushSubscription, type VapidKeys } from 'web-push';

type Store = { keys: VapidKeys; subscriptions: PushSubscription[]; sentIds: string[] };

// Railway sets this when a volume is attached; without one, sign-ups are lost on every deploy.
const folder = process.env.RAILWAY_VOLUME_MOUNT_PATH ?? '.data';
const file = join(folder, 'alerts.json');

let store: Store | undefined;

export function getStore(): Store {
	if (store) return store;
	try {
		store = JSON.parse(readFileSync(file, 'utf8')) as Store;
	} catch (error) {
		// Only a missing file means a fresh start: replacing the keys would cut off every phone.
		if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
		store = { keys: generateVAPIDKeys(), subscriptions: [], sentIds: [] };
		saveStore();
	}
	return store;
}

export function saveStore() {
	mkdirSync(folder, { recursive: true });
	// Write then rename, so a crash can't leave a half-written file.
	writeFileSync(`${file}.tmp`, JSON.stringify(store), { mode: 0o600 });
	renameSync(`${file}.tmp`, file);
}
