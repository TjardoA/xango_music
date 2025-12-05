<script>
	import { catalog } from '$lib/data/catalog.js';

	let { data } = $props();
	const { items, q, medium } = data;
</script>

<div class="mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-14">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Catalogus</p>
			<h1 class="text-3xl font-display text-white md:text-4xl">View all records</h1>
			<p class="text-brand.light/70">Zoek op artiest, titel, stijl of land. Mediumfilter voor vinyl of cd.</p>
		</div>
		<a class="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-white/40 transition" href="/catalog?medium=vinyl">
			Vinyl
		</a>
	</div>

	<form class="mt-6 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/40 md:grid-cols-[2fr_1fr] md:items-center" method="get">
		<input
			class="w-full rounded-2xl bg-brand.dark/60 px-4 py-3 text-sm text-white placeholder:text-white/50 ring-1 ring-white/10 focus:ring-brand.primary focus:outline-none"
			type="search"
			name="q"
			placeholder="Zoek artiest, titel, stijl, land"
			value={q}
		/>
		<div class="flex gap-2">
			<select
				class="w-full rounded-2xl bg-brand.dark/60 px-3 py-3 text-sm text-white ring-1 ring-white/10 focus:ring-brand.primary focus:outline-none"
				name="medium"
				aria-label="Filter op medium"
				value={medium}
			>
				<option value="">Alle media</option>
				<option value="vinyl">Vinyl</option>
				<option value="cd">CD</option>
			</select>
			<button class="rounded-2xl bg-brand.primary px-4 py-3 text-sm font-semibold text-white hover:bg-brand.primary/90 transition" type="submit">
				Filter
			</button>
		</div>
	</form>

	<div class="mt-8 space-y-4">
		{#if items.length === 0}
			<p class="text-brand.light/70">Geen resultaten voor deze filters.</p>
		{/if}
		<div class="space-y-4">
			{#each items as item}
				<article class="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/40 md:grid-cols-[200px_1fr_auto] md:items-center">
					<div class="overflow-hidden rounded-2xl bg-black/40">
						<img src={item.cover} alt={`${item.artist} - ${item.title}`} class="h-full w-full object-cover" />
					</div>
					<div class="space-y-1">
						<p class="text-white text-lg font-semibold">{item.artist} · {item.title}</p>
						<p class="text-sm text-brand.light/70">{item.medium} · {item.country}</p>
						<p class="text-sm text-brand.light/70">{item.mainstyle} / {item.style}</p>
						<p class="text-sm text-brand.light/70">Prijs: {item.price}</p>
					</div>
					<div class="flex flex-col items-end gap-2">
						<span class="rounded-full bg-brand.primary/20 px-3 py-1 text-xs font-semibold text-white ring-1 ring-brand.primary/50">
							{item.releaseYear}
						</span>
						<a class="rounded-full bg-brand.primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand.primary/90 transition" href={`/catalog/${item.slug}`}>
							Details
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</div>
