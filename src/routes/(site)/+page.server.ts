import { redirect } from '@sveltejs/kit';
import { days } from '$lib/itinerary';

export function load({ cookies, isDataRequest, url }) {
	// Greet first-time visitors with the opening page. Only full page loads redirect, so its
	// links still reach the schedule in a browser that blocks cookies.
	if (!isDataRequest && !url.search && !cookies.get('welcomed')) redirect(307, '/welcome');

	const day = url.searchParams.get('day');
	return {
		// Start the page from the server's clock so the first paint is already right.
		now: Date.now(),
		day: days.find(({ date }) => date === day)?.date
	};
}
