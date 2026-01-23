<script>
	import { filterCatalog, catalog } from '$lib/data/catalog.js';

	const { data } = /** @type {{ data: { q?: string; medium?: string } }} */ ($props());
	const { q, medium } = data ?? {};

	let searchValue = $state(q ?? '');
	let mediumValue = $state(medium ?? '');
	let styleValue = $state('');

	const styles = Array.from(new Set(catalog.map((item) => item.mainstyle).filter(Boolean)));
	const totalCount = catalog.length;
	const vinylCount = catalog.filter((item) => item.medium.toLowerCase() === 'vinyl').length;
	const cdCount = catalog.filter((item) => item.medium.toLowerCase() === 'cd').length;

	const baseFiltered = $derived(filterCatalog({ q: searchValue, medium: mediumValue }));
	const filteredItems = $derived(
		baseFiltered.filter((item) => {
			const token = styleValue.trim().toLowerCase();
			if (!token) return true;
			return item.mainstyle.toLowerCase().includes(token) || item.style.toLowerCase().includes(token);
		})
	);

	const handleReset = () => {
		searchValue = '';
		mediumValue = '';
		styleValue = '';
	};

</script>

<div class="mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-14 space-y-8">
	<section class="rounded-3xl border border-white/10 bg-brand.dark/70 p-6 shadow-xl shadow-black/40">
		<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Catalogus</p>
		<div class="mt-3 flex flex-wrap items-center gap-3">
			<h1 class="text-3xl font-display text-white md:text-4xl">Alle releases</h1>
			<span class="rounded-full bg-brand.primary/20 px-3 py-1 text-xs font-semibold text-white ring-1 ring-brand.primary/50">
				{totalCount} items
			</span>
			<span class="rounded-full border border-white/15 px-3 py-1 text-xs text-brand.light/80">Vinyl: {vinylCount}</span>
			<span class="rounded-full border border-white/15 px-3 py-1 text-xs text-brand.light/80">CD: {cdCount}</span>
		</div>
		<p class="mt-2 text-brand.light/70">Zoek op artiest, titel, stijl of land. Filter snel op medium of stijl.</p>
	</section>

	<section class="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/40">
		<form
			class="grid gap-3 md:grid-cols-[2fr_1fr] md:items-center"
			onsubmit={(event) => event.preventDefault()}
		>
			<div class="relative">
				<input
					class="input-surface w-full rounded-2xl pl-11 pr-4 py-3 text-sm text-brand.light placeholder:text-white/50 ring-1 ring-white/10 focus:ring-brand.primary focus:outline-none"
					type="search"
					name="q"
					placeholder="Zoek artiest, titel, stijl, land"
					bind:value={searchValue}
				/>
				<svg xmlns="http://www.w3.org/2000/svg" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z" />
				</svg>
			</div>

			<div class="flex flex-wrap gap-2 md:justify-end">
				<button
					type="button"
					class={`rounded-full px-4 py-2 text-sm font-semibold transition ${mediumValue === '' ? 'bg-brand.primary text-white' : 'border border-white/15 text-brand.light/80 hover:border-brand.primary/60'}`}
					onclick={() => (mediumValue = '')}
				>
					All
				</button>
				<button
					type="button"
					class={`rounded-full px-4 py-2 text-sm font-semibold transition ${mediumValue === 'vinyl' ? 'bg-brand.primary text-white' : 'border border-white/15 text-brand.light/80 hover:border-brand.primary/60'}`}
					onclick={() => (mediumValue = 'vinyl')}
				>
					Vinyl
				</button>
				<button
					type="button"
					class={`rounded-full px-4 py-2 text-sm font-semibold transition ${mediumValue === 'cd' ? 'bg-brand.primary text-white' : 'border border-white/15 text-brand.light/80 hover:border-brand.primary/60'}`}
					onclick={() => (mediumValue = 'cd')}
				>
					CD
				</button>
				<select
					class="input-surface rounded-full px-4 py-2 text-sm text-brand.light ring-1 ring-white/10 focus:ring-brand.primary focus:outline-none"
					bind:value={styleValue}
					aria-label="Filter op stijl"
				>
					<option value="">Alle stijlen</option>
					{#each styles as styleOption}
						<option value={styleOption}>{styleOption}</option>
					{/each}
				</select>
				<button
					type="button"
					class="rounded-full border border-brand.primary/60 px-4 py-2 text-sm font-semibold text-brand.primary hover:border-brand.primary hover:bg-brand.primary/10 transition"
					onclick={handleReset}
				>
					Reset
				</button>
			</div>
		</form>
	</section>

	<section class="space-y-4">
		{#if filteredItems.length === 0}
			<div class="rounded-3xl border border-white/10 bg-white/5 p-6 text-brand.light/75 shadow-lg shadow-black/30">
				<p class="font-semibold text-white">Geen resultaten</p>
				<p class="text-sm">Pas zoekwoord of filters aan om meer items te zien.</p>
			</div>
		{/if}

		<div class="grid gap-4 sm:grid-cols-2">
			{#each filteredItems as item}
				<article class="grid gap-3 rounded-3xl border border-white/10 bg-brand.dark/70 p-4 shadow-lg shadow-black/40 sm:grid-cols-[140px_1fr] sm:items-center">
					<div class="overflow-hidden rounded-2xl bg-black/40">
						<img src={item.cover} alt={`${item.artist} - ${item.title}`} class="h-full w-full object-cover" />
					</div>
					<div class="flex flex-col gap-3">
						<div>
							<p class="text-white text-lg font-semibold">{item.artist} · {item.title}</p>
							<p class="text-sm text-brand.light/70">{item.mainstyle} / {item.style}</p>
							<p class="text-sm text-brand.light/70">{item.medium} · {item.country}</p>
							<p class="text-sm text-brand.light/70">Prijs: {item.price}</p>
						</div>
						<div class="flex flex-wrap gap-2 text-xs text-brand.light/70">
							<span class="rounded-full border border-white/15 px-3 py-1">{item.releaseYear}</span>
							<span class="rounded-full border border-white/15 px-3 py-1">{item.medium}</span>
							<span class="rounded-full border border-white/15 px-3 py-1">{item.country}</span>
						</div>
						<div class="flex gap-2">
							<a class="rounded-full bg-brand.primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand.primary/90 transition" href={`/catalog/${item.slug}`}>
								Details
							</a>
							<a
								class="rounded-full border border-white/20 px-4 py-2 text-sm text-brand.light/80 hover:text-white transition"
								href="/basket"
							>
								Winkelmand
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>
