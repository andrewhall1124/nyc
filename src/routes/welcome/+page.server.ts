export function load({ cookies }) {
	cookies.set('welcomed', '1', { path: '/', maxAge: 60 * 60 * 24 * 365 });
	return { now: Date.now() };
}
