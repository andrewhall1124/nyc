<script lang="ts">
	import { resolve } from '$app/paths';
	import { createClock } from '$lib/clock.svelte';
	import { days } from '$lib/itinerary';
	import { findNextEvents, formatCountdown, formatStart, getNewYorkDate } from '$lib/schedule';

	let { data } = $props();

	const clock = createClock(() => data.now);

	let today = $derived(getNewYorkDate(clock.now));
	let nextEvents = $derived(findNextEvents(clock.now));
</script>

<main>
	<div class="content">
		<h1>Hall Family NYC 2026!</h1>

		<nav class="days" aria-label="Trip days">
			{#each days as day (day.date)}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- resolved, plus a query -->
				<a
					href="{resolve('/')}?day={day.date}"
					class={{ today: day.date === today }}
					aria-current={day.date === today ? 'date' : undefined}
					aria-label="{day.weekday}, {day.label}: {day.title}"
				>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
					<span>{day.weekday.slice(0, 3)}</span>
					<b>{Number(day.date.slice(8))}</b>
				</a>
			{/each}
		</nav>

		<div class="next">
			{#if nextEvents.length}
				<p class="countdown">Next up {formatCountdown(nextEvents[0].start, clock.now)}</p>
				<p class="event">
					{formatStart(nextEvents[0].start)}: {nextEvents.map(({ item }) => item.text).join(' + ')}
				</p>
			{:else}
				<p class="event">That's everything on the schedule!</p>
			{/if}
		</div>

		<div class="links">
			<a class="schedule" href={resolve('/')}>See the schedule</a>
			<a class="food" href={resolve('/food')}>Food</a>
		</div>
	</div>

	<picture>
		<source media="(min-width: 1000px)" srcset="/skyline-desktop.svg" />
		<img src="/skyline-phone.svg" alt="" />
	</picture>
</main>

<style>
	main {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		min-height: 100svh;
		overflow: hidden;
	}

	/* The sun */
	main::before {
		position: absolute;
		top: 37px;
		right: 29px;
		width: 52px;
		height: 52px;
		border-radius: 50%;
		background: var(--food-soft);
		content: '';
	}

	.content {
		position: relative;
		width: 100%;
		max-width: 520px;
		margin: 0 auto;
		padding: 64px 24px 24px;
	}

	h1 {
		font-size: clamp(42px, 13.3vw, 60px);
		line-height: 1;
		letter-spacing: -0.04em;
	}

	.days {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		margin-top: 24px;
		border-radius: 12px;
		background: var(--red-soft);
		color: var(--red-dark);
	}

	.days a {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 56px;
		border-radius: 12px;
		font-size: 13px;
		line-height: 1.2;
		text-decoration: none;
	}

	.days b {
		font-size: 19px;
	}

	.days .today {
		background: var(--red);
		color: #fff;
	}

	.next {
		margin-top: 22px;
	}

	.countdown {
		font-weight: 600;
	}

	.event {
		font-size: 25px;
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 18px;
	}

	.links a {
		display: inline-flex;
		align-items: center;
		min-height: 54px;
		padding: 0 28px;
		border-radius: 27px;
		font-size: 18px;
		font-weight: 700;
		text-decoration: none;
	}

	.links .schedule {
		background: var(--red);
		color: #fff;
	}

	.links .food {
		padding: 0 20px;
		background: var(--food-soft);
		color: var(--food);
	}

	@media (max-width: 359px) {
		.links .schedule,
		.links .food {
			padding: 0 16px;
		}
	}

	/* The artwork is wider than any phone, so it scales to the space left and crops at the sides. */
	picture {
		position: relative;
		flex: 1 0 240px;
		max-height: 440px;
		margin-top: auto;
	}

	img {
		position: absolute;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 100%;
	}

	@media (min-width: 1000px) {
		main::before {
			top: 9vh;
			right: 12.5vw;
			width: 88px;
			height: 88px;
		}

		/* Leaves room below for the low buildings on the left. */
		.content {
			max-width: none;
			margin: 0;
			padding: min(84px, 9vh) 72px 33vh;
		}

		.content > * {
			max-width: 480px;
		}

		h1 {
			font-size: 84px;
		}

		.days {
			margin-top: 32px;
		}

		.days a {
			height: 68px;
			font-size: 15px;
		}

		.days b {
			font-size: 24px;
		}

		.next {
			margin-top: 30px;
		}

		.countdown {
			font-size: 19px;
		}

		.event {
			font-size: 34px;
		}

		picture {
			position: absolute;
			right: 0;
			bottom: 0;
			left: 0;
			height: 58vh;
			max-height: none;
			pointer-events: none;
		}

		.content {
			z-index: 1;
		}

		img {
			object-position: 100% 100%;
		}
	}
</style>
