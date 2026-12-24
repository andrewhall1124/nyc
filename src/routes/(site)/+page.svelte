<script lang="ts">
	import { createClock } from '$lib/clock.svelte';
	import AlertsCard from '$lib/AlertsCard.svelte';
	import EventCard from '$lib/EventCard.svelte';
	import { days, type Item, type Kind } from '$lib/itinerary';
	import MapLink from '$lib/MapLink.svelte';
	import {
		describeDaysLeft,
		events,
		findCurrentEvents,
		findNextEvents,
		findUntimedItems,
		formatClock,
		formatCountdown,
		formatStart,
		getNewYorkDate
	} from '$lib/schedule';

	let { data } = $props();

	const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
	// December 2026 starts on a Tuesday.
	const monthCells = [
		'',
		'',
		...Array.from({ length: 31 }, (_, i) => `2026-12-${String(i + 1).padStart(2, '0')}`)
	];
	const tripDates = new Set(days.map((day) => day.date));
	const kinds: { kind: Kind; name: string }[] = [
		{ kind: 'food', name: 'Food' },
		{ kind: 'sight', name: 'Sights' },
		{ kind: 'show', name: 'Shows' },
		{ kind: 'family', name: 'Family' }
	];
	const tickets = events.filter((event) => event.item.ticket);

	const clock = createClock(() => data.now);

	// Links from the opening page can ask for a day.
	let pickedDate = $derived(data.day);
	let pickedKind = $state<Kind>();

	let now = $derived(clock.now);
	let today = $derived(getNewYorkDate(now));
	let nextEvents = $derived(findNextEvents(now));
	let currentEvents = $derived(findCurrentEvents(now));
	let currentItems = $derived(new Set(currentEvents.map((event) => event.item)));
	let untimedItems = $derived(findUntimedItems(today));
	// Follow today until someone picks a day.
	let selectedDate = $derived(
		pickedDate ??
			(today < days[0].date
				? days[0].date
				: (days.find((d) => d.date === today) ?? days.at(-1)!).date)
	);

	function filterItems(items: Item[] = []) {
		return items.filter((item) => !pickedKind || item.kind === pickedKind);
	}

	let filteredDays = $derived(
		days.map((day) => ({
			day,
			items: filterItems(day.items),
			optional: filterItems(day.optional)
		}))
	);
</script>

<div class="widgets">
	<section class="month" aria-label="Trip days">
		<div class="month-title">
			<h2>December</h2>
			<span>{formatClock(now)} in New York</span>
		</div>
		<div class="grid">
			{#each weekdays as weekday (weekday)}
				<span class="weekday">{weekday}</span>
			{/each}
			{#each monthCells as date, i (i)}
				{#if tripDates.has(date)}
					<button
						class={{ today: date === today }}
						aria-pressed={date === selectedDate}
						aria-label="December {Number(date.slice(8))}{date === today ? ', today' : ''}"
						onclick={() => (pickedDate = date)}>{Number(date.slice(8))}</button
					>
				{:else}
					<span class="off">{date ? Number(date.slice(8)) : ''}</span>
				{/if}
			{/each}
		</div>
	</section>

	<section class="next">
		{#if nextEvents.length}
			<div class="next-top">
				<h2>Next up {formatCountdown(nextEvents[0].start, now)}</h2>
				<span>{nextEvents[0].day.weekday}, {nextEvents[0].day.label}</span>
			</div>
			<div class="next-body">
				<div class="next-time">{formatStart(nextEvents[0].start)}</div>
				{#each nextEvents as { item } (item)}
					<div class="next-event">
						<span>{item.text}</span>
						{#if item.mapQuery}<MapLink query={item.mapQuery} name={item.text} />{/if}
					</div>
				{/each}
			</div>
		{:else}
			<h2>That's everything on the schedule!</h2>
		{/if}
		{#if currentEvents.length || untimedItems.length}
			<div class="next-more">
				{#if currentEvents.length}
					<p><b>Happening now:</b> {currentEvents.map(({ item }) => item.text).join(', ')}</p>
				{/if}
				{#if untimedItems.length}
					<p>
						<b>Also today:</b>
						{untimedItems
							.map((item) => (item.time ? `${item.time} at ${item.text}` : item.text))
							.join(', ')}
					</p>
				{/if}
			</div>
		{/if}
	</section>

	<section class="tickets">
		<h2>Big tickets</h2>
		<ul>
			{#each tickets as event (event.item)}
				<li>
					<div>
						<b>{event.item.ticket}</b>
						<div class="when">{event.day.weekday.slice(0, 3)}, {event.item.time}</div>
					</div>
					<span>{describeDaysLeft(event, now)}</span>
				</li>
			{/each}
		</ul>
	</section>
</div>

<AlertsCard />

<div class="filters" role="group" aria-label="Show only">
	<button class="all" aria-pressed={!pickedKind} onclick={() => (pickedKind = undefined)}
		>All</button
	>
	{#each kinds as { kind, name } (kind)}
		<button
			class={kind}
			aria-pressed={pickedKind === kind}
			onclick={() => (pickedKind = pickedKind === kind ? undefined : kind)}>{name}</button
		>
	{/each}
</div>

<div class="week">
	{#each filteredDays as { day, items, optional } (day.date)}
		<section class={['day', { today: day.date === today, selected: day.date === selectedDate }]}>
			<div class="day-title">
				<div class="number">{Number(day.date.slice(8))}</div>
				<div>
					<div class="day-name">
						{day.weekday}{day.date === today ? ', today' : ''}
					</div>
					<h2>{day.title}</h2>
					{#if day.note}<div class="note">{day.note}</div>{/if}
				</div>
			</div>
			<ul>
				{#each items as item (item)}
					<EventCard {item} isCurrent={currentItems.has(item)} />
				{/each}
			</ul>
			{#if optional.length}
				<h3>Optional</h3>
				<ul>
					{#each optional as item (item)}
						<EventCard {item} isCurrent={currentItems.has(item)} />
					{/each}
				</ul>
			{/if}
			{#if !items.length && !optional.length}
				<p class="empty">None this day</p>
			{/if}
		</section>
	{/each}
</div>

<style>
	.widgets {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 14px;
	}

	.month-title {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		color: var(--muted);
	}

	.month h2 {
		color: var(--ink);
		font-size: 30px;
		line-height: 1.3;
		letter-spacing: -0.02em;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 4px 0;
		align-items: center;
		margin-top: 8px;
		text-align: center;
	}

	.weekday {
		color: var(--muted);
		font-size: 13px;
	}

	.off {
		color: #6d6d77;
		line-height: 32px;
	}

	.grid button {
		height: 44px;
		padding: 0;
		background: var(--red-soft);
		color: var(--red-dark);
		font-weight: 700;
	}

	/* Round the outer corners of each run of trip days: 23–26 and 27–29. */
	.off + button,
	.grid button:nth-child(7n + 1) {
		border-radius: 12px 0 0 12px;
	}

	.grid button:nth-child(7n),
	.grid button:has(+ .off) {
		border-radius: 0 12px 12px 0;
	}

	.grid button.today {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 4px;
	}

	.grid button[aria-pressed='true'] {
		border-radius: 12px;
		background: var(--red);
		color: #fff;
	}

	.next {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 16px;
		padding: 16px 18px 18px;
		border-radius: 18px;
		background: var(--red);
		color: #fff;
	}

	.next h2 {
		font-size: 16px;
	}

	.next-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 12px;
		font-weight: 600;
	}

	.next-body {
		container-type: inline-size;
	}

	.next-time {
		font-size: 50px;
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.04em;
	}

	.next-event {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-top: 6px;
		font-size: 20px;
		font-weight: 600;
		line-height: 1.25;
	}

	.next-more {
		display: grid;
		gap: 4px;
		padding-top: 12px;
		border-top: 1px solid #e58a96;
		font-size: 15px;
	}

	.tickets {
		padding: 18px;
		border-radius: 18px;
		background: #f4f3f7;
	}

	.tickets h2 {
		margin-bottom: 6px;
		font-size: 20px;
	}

	.tickets li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 8px 0;
		border-top: 1px solid var(--line);
		line-height: 1.3;
	}

	.tickets span {
		color: var(--show);
		font-weight: 700;
		white-space: nowrap;
	}

	.when {
		color: var(--muted);
		font-size: 14px;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: 14px 0;
	}

	.filters button {
		min-height: 44px;
		padding: 0 14px;
		border-radius: 10px;
		background: var(--soft);
		color: var(--strong);
		font-weight: 600;
	}

	.filters button[aria-pressed='true'] {
		background: var(--strong);
		color: #fff;
	}

	.all {
		--soft: #f4f3f7;
		--strong: var(--ink);
	}

	.food {
		--soft: var(--food-soft);
		--strong: var(--food);
	}

	.sight {
		--soft: var(--sight-soft);
		--strong: var(--sight);
	}

	.show {
		--soft: var(--show-soft);
		--strong: var(--show);
	}

	.family {
		--soft: var(--family-soft);
		--strong: var(--family);
	}

	.day {
		display: none;
		padding-top: 16px;
		border-top: 1px solid var(--line);
	}

	.day.selected {
		display: block;
	}

	.day-title {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-bottom: 14px;
	}

	.number {
		color: var(--red);
		font-size: 60px;
		font-weight: 700;
		line-height: 0.9;
		letter-spacing: -0.04em;
	}

	.day-name {
		font-weight: 600;
	}

	.day h2 {
		font-size: 20px;
		line-height: 1.2;
	}

	.note {
		color: var(--red);
		font-weight: 600;
	}

	.day ul {
		display: grid;
		gap: 6px;
	}

	.day h3 {
		margin: 14px 0 6px;
		font-size: 16px;
	}

	.empty {
		color: var(--muted);
	}

	/* Keep all five on one row. */
	@media (max-width: 480px) {
		.filters button {
			flex: 1 1 auto;
			padding: 0 4px;
		}
	}

	/* Phones read the month, the next event and the day's plan before the tickets. */
	@media (max-width: 999px) {
		.widgets {
			display: contents;
		}

		:global(main) {
			display: flex;
			flex-direction: column;
			gap: 14px;
		}

		.filters {
			margin: 0;
		}

		.tickets {
			order: 1;
		}
	}

	@media (min-width: 1000px) {
		.widgets {
			grid-template-columns: 300px minmax(0, 1fr) 270px;
			gap: 28px;
		}

		.next {
			padding: 26px 30px;
		}

		.next-time {
			/* Shrink so "Midnight" fits when the card is narrow. */
			font-size: min(76px, 21cqi);
		}

		.next-event {
			font-size: 25px;
		}

		.tickets {
			padding: 24px;
		}

		.filters {
			margin: 22px 0;
		}

		.week {
			display: grid;
			grid-template-columns: repeat(7, minmax(0, 1fr));
			border-top: 1px solid var(--line);
		}

		.day,
		.day.selected {
			display: block;
			padding: 14px 7px 18px;
			border-top: 0;
			border-left: 1px solid var(--line);
		}

		.day.today {
			background: #fff4f5;
		}

		.day.selected {
			box-shadow: inset 0 3px 0 var(--red);
		}

		.day-title {
			display: block;
			min-height: 146px;
			margin: 0;
			padding: 0 4px;
		}

		.number {
			color: var(--ink);
			font-size: 36px;
			line-height: 1.1;
		}

		.today .number {
			color: var(--red);
		}

		.day-name {
			color: var(--muted);
			font-size: 14px;
		}

		.day h2,
		.note,
		.day h3 {
			font-size: 14px;
			line-height: 1.3;
		}

		.empty {
			padding: 0 4px;
			font-size: 14px;
		}
	}
</style>
