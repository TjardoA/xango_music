import { filterCatalog } from '$lib/data/catalog.js';

export const load = ({ url }) => {
	const q = url.searchParams.get('q') ?? '';
	const medium = url.searchParams.get('medium') ?? '';
	return {
		q,
		medium,
		items: filterCatalog({ q, medium })
	};
};
