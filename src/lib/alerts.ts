import { days, type Day, type Item } from '$lib/itinerary';
import { events, formatStart, parseTime } from '$lib/schedule';

export type Alert = { id: string; title: string; body: string; url: string };
export type ScheduledAlert = Alert & { sendAt: number };

const HOUR = 60 * 60_000;
/** Nothing is sent earlier in the day than this. */
const MORNING = '07:30';

function describeItem(item: Item) {
	if (!item.time) return item.text;
	return item.start ? `${item.time}: ${item.text}` : `${item.time} at ${item.text}`;
}

function buildMorningAlert(day: Day): ScheduledAlert {
	const timed = day.items.filter((item) => item.start).map(describeItem);
	const untimed = day.items.filter((item) => !item.start).map(describeItem);
	return {
		id: `morning-${day.date}`,
		sendAt: parseTime(day.date, MORNING),
		title: `Today: ${day.title}`,
		body: [...timed, ...(untimed.length ? [`Also: ${untimed.join(', ')}`] : [])].join('\n'),
		url: `/?day=${day.date}`
	};
}

function buildHeadsUpAlerts(): ScheduledAlert[] {
	const starts = [...new Set(events.map((event) => event.start))];
	return starts.map((start) => {
		const group = events.filter((event) => event.start === start);
		const { day } = group[0];
		const places = group.flatMap(({ item }) => item.mapQuery?.replace(', New York, NY', '') ?? []);
		return {
			id: `heads-up-${start}`,
			sendAt: start - HOUR,
			title: `In 1 hour: ${group
				.map(({ item }) => (day.optional?.includes(item) ? `${item.text} (optional)` : item.text))
				.join(' + ')}`,
			body: [formatStart(start), ...places].join('\n'),
			url: `/?day=${day.date}`
		};
	});
}

// The first day is only the late arrival, so it has no morning summary. A heads-up that would
// come before the morning summary is dropped, since the summary already lists that plan.
export const scheduledAlerts: ScheduledAlert[] = [
	...days.slice(1).map(buildMorningAlert),
	...buildHeadsUpAlerts().filter(({ sendAt }) => {
		const morning = days.map((day) => parseTime(day.date, MORNING));
		return !morning.some((time) => sendAt < time && time - sendAt < 6 * HOUR);
	})
].sort((a, b) => a.sendAt - b.sendAt);
