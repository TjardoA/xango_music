<script>
	/**
	 * @typedef {import('$lib/data/catalog.js').catalog[number]} CatalogItem
	 */

	const { data } = /** @type {{ data: { item: CatalogItem } }} */ ($props());
	const { item } = data;
</script>

<div class="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-12">
	<div
		class="rounded-[30px] border p-10 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.35)] ring-1 ring-white/10"
		style="background-color: var(--surface-1); color: var(--fg); border-color: var(--surface-border);"
	>
		<div class="grid gap-10 md:grid-cols-[340px_1fr] md:items-center">
			<div class="w-[260px] rounded-3xl bg-black p-4 shadow-xl shadow-black/45 sm:w-[280px] md:w-[300px]">
				<img src={item.cover} alt={`${item.artist} - ${item.title}`} class="h-full w-full rounded-2xl object-cover" />
			</div>

			<div class="flex flex-col gap-4 text-[#1f120e] dark:text-white" style="color: var(--fg);">
				<div class="space-y-1">
					<h1 class="text-[28px] font-display font-semibold md:text-[30px]">
						{item.artist} · {item.title}
					</h1>
					<p class="text-[15px] text-[#2f2116] dark:text-white/80" style="color: color-mix(in srgb, var(--fg) 85%, transparent);">{item.mainstyle} · {item.style}</p>
					<p class="text-[15px] text-[#2f2116] dark:text-white/80" style="color: color-mix(in srgb, var(--fg) 85%, transparent);">{item.medium} · {item.country}</p>
					<p class="text-[16px] font-semibold text-[#1f120e] dark:text-white" style="color: var(--fg);">Prijs: {item.price}</p>
				</div>

				<div class="flex flex-wrap gap-2 text-sm text-[#2f2116] dark:text-white/80">
					<span class="rounded-full border px-3 py-1.5" style="border-color: var(--surface-border); background-color: color-mix(in srgb, var(--surface-2) 70%, #f7edde); color: var(--fg);">{item.releaseYear}</span>
					<span class="rounded-full border px-3 py-1.5" style="border-color: var(--surface-border); background-color: color-mix(in srgb, var(--surface-2) 70%, #f7edde); color: var(--fg);">{item.medium}</span>
					<span class="rounded-full border px-3 py-1.5" style="border-color: var(--surface-border); background-color: color-mix(in srgb, var(--surface-2) 70%, #f7edde); color: var(--fg);">{item.country}</span>
				</div>

				<div class="flex flex-wrap gap-3 text-sm font-semibold">
					<a
						class="inline-flex items-center justify-center rounded-full border px-5 py-2 transition"
						style="border-color: var(--surface-border); background-color: color-mix(in srgb, var(--surface-2) 70%, #f7edde); color: var(--fg);"
						href="/basket"
					>
						Winkelmand
					</a>
				</div>
			</div>
		</div>
	</div>
</div>
