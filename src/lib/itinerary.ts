import type { MapPlace } from '$lib/maps';

export type Item = {
	time?: string;
	text: string;
	places?: MapPlace[];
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

const kossars = {
	label: "Kossar's Bagels",
	query: "Kossar's Bagels & Bialys, 270 W 72nd St, New York, NY"
};
const simo = { label: 'Simo Pizza', query: 'Simò Pizza, 1290 6th Ave, New York, NY' };
const barclays = { label: 'Barclays', query: 'Barclays, 745 7th Ave, New York, NY' };
const rockefeller = { label: 'Rockefeller Center', query: 'Rockefeller Center, New York, NY' };
const timesSquare = { label: 'Times Square', query: 'Times Square, New York, NY' };
const centralPark = { label: 'Central Park', query: 'Central Park, New York, NY' };
const rockettes = {
	label: 'Rockettes',
	query: 'Radio City Music Hall, 1260 6th Ave, New York, NY'
};
const thisBowl = { label: 'This Bowl', query: 'Thisbowl, 182 Spring St, New York, NY' };
const forgione = { label: 'Forgione', query: 'Forgione, 30 Hudson St, New York, NY' };
const lincolnCenter = {
	label: 'Lincoln Center',
	query: 'AMC Lincoln Square 13, 1998 Broadway, New York, NY'
};
const circleLine = {
	label: 'Circle Line sunset cruise',
	query: 'Circle Line Downtown, Pier 16, South Street Seaport, New York, NY'
};
const hudsonYards = { label: 'Hudson Yards', query: 'Hudson Yards, New York, NY' };
const losTacos = {
	label: 'Los Tacos No. 1',
	query: 'Los Tacos No. 1, 75 9th Ave, New York, NY'
};
const highLine = { label: 'High Line', query: 'The High Line, New York, NY' };
const chelseaMarket = {
	label: 'Chelsea Market',
	query: 'Chelsea Market, 75 9th Ave, New York, NY'
};
const wallStreet = { label: 'Wall Street', query: 'Wall Street, New York, NY' };
const memorial = { label: '9/11 Memorial', query: '9/11 Memorial & Museum, New York, NY' };
const brooklynBridge = { label: 'Brooklyn Bridge', query: 'Brooklyn Bridge, New York, NY' };
const dumbo = { label: 'DUMBO', query: 'DUMBO, Brooklyn, NY' };
const schmigadoon = {
	label: 'Schmigadoon!',
	query: 'Nederlander Theatre, 208 W 41st St, New York, NY'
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
			{ text: "Breakfast: Kossar's Bagels", places: [kossars] },
			{ time: '10am–12pm', text: 'Steven shadows Andrew at Barclays', places: [barclays] },
			{ time: '12pm–6pm', text: 'Visit with the Hunts' },
			{ time: '12pm', text: 'Lunch at Simo Pizza with the Hunts', places: [simo] },
			{ text: 'Rockefeller Center', places: [rockefeller] },
			{ text: 'Times Square', places: [timesSquare] },
			{ text: 'Dinner' },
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
			{ text: 'Walk/run in Central Park', places: [centralPark] },
			{ text: 'Dinner' },
			{ time: '10pm', text: 'Rockettes', places: [rockettes] }
		]
	},
	{
		date: '2026-12-26',
		weekday: 'Saturday',
		label: 'Dec 26',
		title: 'West Side Highway + Chelsea Market',
		items: [
			{ text: 'Lunch: Los Tacos No. 1', places: [losTacos] },
			{ text: 'Walk the High Line', places: [highLine] },
			{ text: 'Chelsea Market', places: [chelseaMarket] },
			{ text: 'Dinner at Forgione in Tribeca', places: [forgione] }
		],
		optional: [
			{
				text: 'Walk/ride the West Side Highway to Hudson Yards',
				places: [hudsonYards]
			}
		]
	},
	{
		date: '2026-12-27',
		weekday: 'Sunday',
		label: 'Dec 27',
		title: 'Church + Circle Line',
		items: [
			{ time: '1:30pm–2:30pm', text: 'Church' },
			{
				time: '4pm',
				text: 'Circle Line sunset cruise from Pier 16 at the Seaport (90 minutes)',
				places: [circleLine]
			}
		],
		optional: [{ time: '8pm', text: 'Andrew and Mom night hike' }]
	},
	{
		date: '2026-12-28',
		weekday: 'Monday',
		label: 'Dec 28',
		title: 'SoHo + West Village + Dune 3',
		items: [
			{ time: '10–11am', text: 'Shopping (go early to avoid the crowds)' },
			{ text: 'Lunch: This Bowl', places: [thisBowl] },
			{ time: '6pm', text: 'Dune at Lincoln Center', places: [lincolnCenter] }
		]
	},
	{
		date: '2026-12-29',
		weekday: 'Tuesday',
		label: 'Dec 29',
		title: 'FiDi + Brooklyn + Broadway',
		items: [
			{ text: 'Wall Street', places: [wallStreet] },
			{ text: '9/11 Memorial', places: [memorial] },
			{ text: 'Walk the Brooklyn Bridge', places: [brooklynBridge] },
			{ text: 'See DUMBO', places: [dumbo] },
			{ time: '7pm', text: 'Broadway show: Schmigadoon!', places: [schmigadoon] }
		],
		optional: [{ text: 'Brooklyn pizza' }]
	}
];
