import { error } from '@sveltejs/kit';
import { findCatalogItem } from '$lib/data/catalog.js';

export const load = ({ params }) => {
	const item = findCatalogItem(params.slug);
	if (!item) {
		throw error(404, 'Release niet gevonden');
	}
	return { item };
};
