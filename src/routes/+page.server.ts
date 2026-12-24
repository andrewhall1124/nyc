// Start the page from the server's clock so the first paint is already right.
export function load() {
	return { now: Date.now() };
}
