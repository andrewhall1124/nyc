import { days, type Day, type Item } from '$lib/itinerary';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** How long something without an end time counts as happening. */
const DEFAULT_LENGTH = 30 * MINUTE;

export type TimedEvent = { item: Item; day: Day; start: number; end: number };

// The whole trip falls in Eastern Standard Time, so the offset is fixed.
export function parseTime(date: string, time: string) {
	const [hours, minutes] = time.split(':').map(Number);
	return Date.parse(`${date}T00:00:00-05:00`) + (hours * 60 + minutes) * MINUTE;
}

export const events: TimedEvent[] = days
	.flatMap((day) =>
		[...day.items, ...(day.optional ?? [])].flatMap((item) => {
			if (!item.start) return [];
			const start = parseTime(day.date, item.start);
			const end = item.end ? parseTime(day.date, item.end) : start + DEFAULT_LENGTH;
			return [{ item, day, start, end }];
		})
	)
	.sort((a, b) => a.start - b.start);

/** The next thing to start, plus anything else starting at the same moment. */
export function findNextEvents(now: number) {
	const next = events.find((event) => event.start > now);
	return next ? events.filter((event) => event.start === next.start) : [];
}

export function findCurrentEvents(now: number) {
	return events.filter((event) => event.start <= now && now < event.end);
}

/** Today's plans that have no clock time, so can't be counted down to. */
export function findUntimedItems(today: string) {
	return days.find((day) => day.date === today)?.items.filter((item) => !item.start) ?? [];
}

export function getNewYorkDate(now: number) {
	return new Date(now).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
}

export function formatClock(now: number) {
	return new Date(now)
		.toLocaleTimeString('en-US', {
			timeZone: 'America/New_York',
			hour: 'numeric',
			minute: '2-digit'
		})
		.replace(/\s/g, '')
		.toLowerCase();
}

/** A start time as the itinerary writes it: "10pm", "1:30pm" or "Midnight". */
export function formatStart(start: number) {
	const time = formatClock(start).replace(':00', '');
	return time === '12am' ? 'Midnight' : time;
}

export function formatCountdown(start: number, now: number) {
	const minutes = Math.ceil((start - now) / MINUTE);
	if (minutes < 60) return `in ${minutes} min`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `in ${hours} hr${minutes % 60 ? ` ${minutes % 60} min` : ''}`;
	const wholeDays = Math.floor(hours / 24);
	return `in ${wholeDays} ${wholeDays === 1 ? 'day' : 'days'}${hours % 24 ? ` ${hours % 24} hr` : ''}`;
}

export function describeDaysLeft(event: TimedEvent, now: number) {
	if (now >= event.end) return 'Done';
	if (now >= event.start) return 'Now';
	const daysLeft = Math.round((Date.parse(event.day.date) - Date.parse(getNewYorkDate(now))) / DAY);
	if (daysLeft === 0) return 'Today';
	return daysLeft === 1 ? 'Tomorrow' : `${daysLeft} days`;
}
