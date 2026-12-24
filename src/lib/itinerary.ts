export type Kind = 'food' | 'sight' | 'show' | 'family';

export type Item = {
	/** Shown above the text: a clock time, or a meal like "Lunch". */
	time?: string;
	/** 24-hour New York start time. Items without one can't be counted down to. */
	start?: string;
	end?: string;
	text: string;
	kind: Kind;
	/** Street address, when it's worth showing under the text. */
	address?: string;
	/** What to search for in Apple Maps. */
	mapQuery?: string;
	/** Short name; set on ticketed events to list them under Big tickets. */
	ticket?: string;
};

export type Day = {
	date: string;
	weekday: string;
	label: string;
	note?: string;
	title: string;
	items: Item[];
	optional?: Item[];
};

export const days: Day[] = [
	{
		date: '2026-12-23',
		weekday: 'Wednesday',
		label: 'Dec 23',
		title: 'Settle In',
		items: [{ time: 'Midnight', start: '24:00', text: 'Arrive', kind: 'family' }]
	},
	{
		date: '2026-12-24',
		weekday: 'Thursday',
		label: 'Dec 24',
		note: 'Christmas Eve!',
		title: 'Midtown + The Hunts',
		items: [
			{
				time: 'Breakfast',
				text: "Kossar's Bagels",
				kind: 'food',
				mapQuery: "Kossar's Bagels & Bialys, 270 W 72nd St, New York, NY"
			},
			{
				time: '10am–12pm',
				start: '10:00',
				end: '12:00',
				kind: 'family',
				text: 'Steven shadows Andrew at Barclays',
				mapQuery: 'Barclays, 745 7th Ave, New York, NY'
			},
			{
				time: '12pm–6pm',
				start: '12:00',
				end: '18:00',
				kind: 'family',
				text: 'Visit with the Hunts'
			},
			{
				time: '12pm',
				start: '12:00',
				kind: 'food',
				text: 'Lunch at Simo Pizza with the Hunts',
				mapQuery: 'Simò Pizza, 1290 6th Ave, New York, NY'
			},
			{ text: 'Rockefeller Center', kind: 'sight', mapQuery: 'Rockefeller Center, New York, NY' },
			{ text: 'Times Square', kind: 'sight', mapQuery: 'Times Square, New York, NY' },
			{
				time: '7pm',
				start: '19:00',
				text: 'Dinner at Forgione in Tribeca',
				kind: 'food',
				mapQuery: 'Forgione, 30 Hudson St, New York, NY'
			},
			{ text: 'Christmas Vacation movie night', kind: 'show' }
		]
	},
	{
		date: '2026-12-25',
		weekday: 'Friday',
		label: 'Dec 25',
		note: 'Christmas!',
		title: 'Christmas + Central Park + Rockettes',
		items: [
			{ time: '8am', start: '08:00', kind: 'family', text: 'Presents' },
			{ text: 'Breakfast at home', kind: 'food' },
			{ text: 'Walk/run in Central Park', kind: 'sight', mapQuery: 'Central Park, New York, NY' },
			{ text: 'Dinner', kind: 'food' },
			{
				time: '10pm',
				start: '22:00',
				text: 'Rockettes',
				kind: 'show',
				ticket: 'Rockettes',
				mapQuery: 'Radio City Music Hall, 1260 6th Ave, New York, NY'
			}
		]
	},
	{
		date: '2026-12-26',
		weekday: 'Saturday',
		label: 'Dec 26',
		title: 'West Side Highway + Chelsea Market',
		items: [
			{
				time: 'Lunch',
				text: 'Los Tacos No. 1',
				kind: 'food',
				mapQuery: 'Los Tacos No. 1, 75 9th Ave, New York, NY'
			},
			{ text: 'Walk the High Line', kind: 'sight', mapQuery: 'The High Line, New York, NY' },
			{
				text: 'Chelsea Market',
				kind: 'sight',
				mapQuery: 'Chelsea Market, 75 9th Ave, New York, NY'
			},
			{ text: 'Dinner', kind: 'food' }
		],
		optional: [
			{
				text: 'Walk/ride the West Side Highway to Hudson Yards',
				kind: 'sight',
				mapQuery: 'Hudson Yards, New York, NY'
			}
		]
	},
	{
		date: '2026-12-27',
		weekday: 'Sunday',
		label: 'Dec 27',
		title: 'Church + Circle Line',
		items: [
			{ time: '1:30pm–2:30pm', start: '13:30', end: '14:30', kind: 'family', text: 'Church' },
			{
				time: '4pm',
				start: '16:00',
				end: '17:30',
				kind: 'show',
				ticket: 'Circle Line cruise',
				text: 'Circle Line sunset cruise (90 minutes)',
				address: 'Pier 16, 89 South St',
				mapQuery: 'Circle Line Downtown, Pier 16, 89 South St, New York, NY'
			}
		],
		optional: [{ time: '8pm', start: '20:00', kind: 'family', text: 'Andrew and Mom night hike' }]
	},
	{
		date: '2026-12-28',
		weekday: 'Monday',
		label: 'Dec 28',
		title: 'SoHo + West Village + Dune 3',
		items: [
			{
				time: '10–11am',
				start: '10:00',
				end: '11:00',
				kind: 'sight',
				text: 'Shopping (go early to avoid the crowds)'
			},
			{
				time: 'Lunch',
				text: 'This Bowl',
				kind: 'food',
				mapQuery: 'Thisbowl, 182 Spring St, New York, NY'
			},
			{
				time: '6pm',
				start: '18:00',
				kind: 'show',
				ticket: 'Dune',
				text: 'Dune at Lincoln Center',
				mapQuery: 'AMC Lincoln Square 13, 1998 Broadway, New York, NY'
			}
		]
	},
	{
		date: '2026-12-29',
		weekday: 'Tuesday',
		label: 'Dec 29',
		title: 'FiDi + Brooklyn + Broadway',
		items: [
			{ text: 'Wall Street', kind: 'sight', mapQuery: 'Wall Street, New York, NY' },
			{ text: '9/11 Memorial', kind: 'sight', mapQuery: '9/11 Memorial & Museum, New York, NY' },
			{
				text: 'Walk the Brooklyn Bridge',
				kind: 'sight',
				mapQuery: 'Brooklyn Bridge, New York, NY'
			},
			{ text: 'See DUMBO', kind: 'sight', mapQuery: 'DUMBO, Brooklyn, NY' },
			{
				time: '7pm',
				start: '19:00',
				kind: 'show',
				ticket: 'Schmigadoon!',
				text: 'Broadway show: Schmigadoon!',
				mapQuery: 'Nederlander Theatre, 208 W 41st St, New York, NY'
			}
		],
		optional: [{ text: 'Brooklyn pizza', kind: 'food' }]
	}
];
