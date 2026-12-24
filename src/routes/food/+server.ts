import { resolve } from '$app/paths';
import { redirect } from '@sveltejs/kit';

/** The food page is gone; send links people already have to the schedule. */
export function GET() {
	redirect(307, resolve('/'));
}
