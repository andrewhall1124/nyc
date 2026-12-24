export type Item = {
	time?: string;
	text: string;
};

export type Day = {
	date: string;
	weekday: string;
	label: string;
	note?: string;
	title: string;
	items: Item[];
};

export const days: Day[] = [
	{
		date: '2026-12-23',
		weekday: 'Wednesday',
		label: 'Dec 23',
		title: 'Settle In',
		items: [{ time: 'Midnight', text: 'Arrive' }]
	},
	{
		date: '2026-12-24',
		weekday: 'Thursday',
		label: 'Dec 24',
		note: 'Christmas Eve!',
		title: 'Midtown + The Hunts',
		items: [
			{ text: "Breakfast: Kossar's Bagels" },
			{ time: '10am–12pm', text: 'Steven shadows Andrew' },
			{ time: '12pm–6pm', text: 'Visit with the Hunts' },
			{ time: '12pm', text: 'Lunch at Simo Pizza with the Hunts' },
			{ text: 'Rockefeller Center and Times Square' },
			{ text: 'Dinner for 7' },
			{ text: 'Christmas Vacation movie night' }
		]
	},
	{
		date: '2026-12-25',
		weekday: 'Friday',
		label: 'Dec 25',
		note: 'Christmas!',
		title: 'Christmas + Central Park + Rockettes',
		items: [
			{ time: '8am', text: 'Presents' },
			{ text: 'Breakfast at home' },
			{ text: 'Walk/run in Central Park' },
			{ text: 'Dinner for 7' },
			{ time: '10pm', text: 'Rockettes' }
		]
	},
	{
		date: '2026-12-26',
		weekday: 'Saturday',
		label: 'Dec 26',
		title: 'SoHo + West Village + Dune 3',
		items: [
			{ time: '10–11am', text: 'Shopping (go early to avoid the crowds)' },
			{ text: 'Lunch: This Bowl' },
			{ time: '6pm', text: 'Dune at Lincoln Center' }
		]
	},
	{
		date: '2026-12-27',
		weekday: 'Sunday',
		label: 'Dec 27',
		title: 'Church + Circle Line',
		items: [
			{ time: '1:30pm–2:30pm', text: 'Church' },
			{ time: '4pm', text: 'Circle Line sunset cruise from FiDi (90 minutes)' },
			{ time: '8pm', text: 'Andrew and Mom night hike?' }
		]
	},
	{
		date: '2026-12-28',
		weekday: 'Monday',
		label: 'Dec 28',
		title: 'West Side Highway + Chelsea Market',
		items: [
			{ text: 'Optional: walk/ride the West Side Highway to Hudson Yards' },
			{ text: 'Lunch: Los Tacos No. 1' },
			{ text: 'Walk the High Line' },
			{ text: 'Chelsea Market' }
		]
	},
	{
		date: '2026-12-29',
		weekday: 'Tuesday',
		label: 'Dec 29',
		title: 'FiDi + Brooklyn + Broadway',
		items: [
			{ text: 'Wall Street and the 9/11 Memorial' },
			{ text: 'Walk the Brooklyn Bridge' },
			{ text: 'See DUMBO' },
			{ text: 'Brooklyn pizza?' },
			{ time: '7pm', text: 'Broadway show: Schmigadoon!' }
		]
	}
];
