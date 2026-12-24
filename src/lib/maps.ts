export function buildMapsUrl(query: string) {
	return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}
