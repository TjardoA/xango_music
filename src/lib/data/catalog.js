export const catalog = [
	{
		slug: 'desert-groove',
		artist: 'Various Artists',
		title: 'Desert Groove',
		medium: 'Vinyl',
		country: 'Morocco',
		mainstyle: 'World',
		style: 'Gnawa / Jazz',
		price: '€24,00',
		cover: '/placeholder/cover1.svg',
		releaseYear: 2023,
		memoTitle: 'Tracks',
		tracks: ['Dunes', 'Midnight Caravan', 'Oasis', 'Sahara Pulse'],
		description:
			'Grooves uit Noord-Afrika met een moderne jazz-kern. Curated door Xango Music met premium persing.'
	},
	{
		slug: 'midnight-caravan',
		artist: 'Luna Quartet',
		title: 'Midnight Caravan',
		medium: 'CD',
		country: 'Portugal',
		mainstyle: 'Jazz',
		style: 'Fado / Contemporary Jazz',
		price: '€16,50',
		cover: '/placeholder/cover2.svg',
		releaseYear: 2022,
		memoTitle: 'Tracks',
		tracks: ['Lisbon Lights', 'Tejo', 'Caravan', 'Saudade Groove'],
		description: 'Jazz ontmoet fado met warme arrangementen en akoestische sfeer.'
	},
	{
		slug: 'nomad-sun',
		artist: 'Oran Collective',
		title: 'Nomad Sun',
		medium: 'Vinyl',
		country: 'Algeria',
		mainstyle: 'World',
		style: 'Desert Blues',
		price: '€22,00',
		cover: '/placeholder/cover3.svg',
		releaseYear: 2021,
		memoTitle: 'Tracks',
		tracks: ['Nomad Sun', 'Horizon', 'Route 10', 'Circles'],
		description: 'Desert blues met percussie en analoge synths; ideaal voor vinyl-luisteraars.'
	}
];

/**
 * @param {{ q?: string; medium?: string }} [params]
 */
export function filterCatalog({ q = '', medium } = {}) {
	const query = q.trim().toLowerCase();
	return catalog.filter((item) => {
		const matchesQuery =
			!query ||
			item.artist.toLowerCase().includes(query) ||
			item.title.toLowerCase().includes(query) ||
			item.mainstyle.toLowerCase().includes(query) ||
			item.style.toLowerCase().includes(query) ||
			item.country.toLowerCase().includes(query);
		const matchesMedium = !medium || item.medium.toLowerCase() === medium.toLowerCase();
		return matchesQuery && matchesMedium;
	});
}

/** @param {string} slug */
export function findCatalogItem(slug) {
	return catalog.find((item) => item.slug === slug);
}
