export type Location = {
	neighborhood: string;
	address: string;
	query?: string;
};

export type Restaurant = {
	name: string;
	kind: string;
	locations: Location[];
};

export const restaurants: Restaurant[] = [
	{
		name: "All'Antico Vinaio",
		kind: 'Italian sandwiches',
		locations: [
			{ neighborhood: 'Midtown', address: '729 8th Ave' },
			{ neighborhood: 'Greenwich Village', address: '225 Sullivan St' },
			{ neighborhood: 'Upper East Side', address: '36 E 60th St' }
		]
	},
	{
		name: 'Los Tacos No. 1',
		kind: 'Tacos',
		locations: [
			{ neighborhood: 'Chelsea', address: '75 9th Ave (Chelsea Market)' },
			{ neighborhood: 'Hudson Yards', address: '508 W 34th St' },
			{ neighborhood: 'Midtown', address: '229 W 43rd St (Times Square)' },
			{ neighborhood: 'Midtown', address: '125 Park Ave (Grand Central)' },
			{ neighborhood: 'NoHo', address: '340 Lafayette St' }
		]
	},
	{
		name: 'Made in New York Pizza',
		kind: 'Pizza',
		locations: [
			{ neighborhood: 'West Village', address: '561 Hudson St' },
			{ neighborhood: 'Upper West Side', address: '421 Amsterdam Ave' },
			{ neighborhood: 'Midtown', address: '512 7th Ave' }
		]
	},
	{
		name: "L'industrie Pizzeria",
		kind: 'Pizza',
		locations: [
			{ neighborhood: 'West Village', address: '104 Christopher St' },
			{ neighborhood: 'Little Italy', address: '197 Grand St' },
			{ neighborhood: 'Williamsburg', address: '254 S 2nd St, Brooklyn' }
		]
	},
	{
		name: 'Tompkins Square Bagels',
		kind: 'Bagels',
		locations: [
			{ neighborhood: 'East Village', address: '165 Avenue A' },
			{ neighborhood: 'East Village', address: '184 2nd Ave' },
			{ neighborhood: 'Union Square', address: '23 E 17th St' }
		]
	},
	{
		name: 'Steam',
		kind: 'Dim sum',
		locations: [{ neighborhood: 'Greenwich Village', address: '470 6th Ave' }]
	},
	{
		name: "Mimi's",
		kind: 'Frozen yogurt',
		locations: [
			{ neighborhood: 'Upper East Side', address: '997 Lexington Ave' },
			{
				neighborhood: 'SoHo',
				address: 'Find on map',
				query: "Mimi's Frozen Yogurt, SoHo, New York, NY"
			}
		]
	}
];

export function buildMapQuery(restaurant: Restaurant, location: Location) {
	if (location.query) return location.query;
	const address = location.address.replace(/ \(.*\)$/, '');
	const city = address.includes('Brooklyn') ? '' : ', New York, NY';
	return `${restaurant.name}, ${address}${city}`;
}

export const neighborhoods = [
	...new Set(restaurants.flatMap((restaurant) => restaurant.locations.map((l) => l.neighborhood)))
].sort();
