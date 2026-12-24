export type MapPlace = {
	label: string;
	query: string;
};

export function buildAppleMapsUrl(query: string) {
	return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsUrl(query: string) {
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export type Segment = {
	text: string;
	place?: MapPlace;
};

// Split text into plain and linked segments, linking the first occurrence of each place label.
export function splitSegments(text: string, places: MapPlace[] = []): Segment[] {
	const matches = places
		.map((place) => ({ place, start: text.indexOf(place.label) }))
		.filter((match) => match.start >= 0)
		.sort((a, b) => a.start - b.start);

	const segments: Segment[] = [];
	let cursor = 0;
	for (const { place, start } of matches) {
		if (start < cursor) continue;
		if (start > cursor) segments.push({ text: text.slice(cursor, start) });
		segments.push({ text: place.label, place });
		cursor = start + place.label.length;
	}
	if (cursor < text.length) segments.push({ text: text.slice(cursor) });
	return segments;
}
