<script>
	import { browser } from '$app/environment';

	let { data } = $props();
	const { item } = data;
	let shareStatus = $state('');

	const shareItem = async () => {
		try {
			if (browser && navigator.share) {
				await navigator.share({
					title: `${item.artist} - ${item.title}`,
					url: window.location.href
				});
				shareStatus = 'Gedeeld';
			} else if (browser && navigator.clipboard) {
				await navigator.clipboard.writeText(window.location.href);
				shareStatus = 'Link gekopieerd';
			} else {
				shareStatus = 'Kopieer: ' + window.location.href;
			}
			setTimeout(() => (shareStatus = ''), 2000);
		} catch (err) {
			shareStatus = 'Kon niet delen';
			setTimeout(() => (shareStatus = ''), 2000);
		}
	};
</script>

<div class="mx-auto max-w-5xl px-6 py-10 md:px-8 md:py-14">
	<a class="text-sm text-brand.light/70 hover:text-white" href="/catalog">← Terug naar catalogus</a>

	<div class="mt-6 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/40 md:grid-cols-[1fr_1.2fr] md:items-start">
		<div class="space-y-4">
			<div class="overflow-hidden rounded-2xl bg-black/40">
				<img src={item.cover} alt={`${item.artist} - ${item.title}`} class="h-full w-full object-cover" />
			</div>
			<button
				class="w-full rounded-2xl bg-brand.primary px-4 py-3 text-sm font-semibold text-white hover:bg-brand.primary/90 transition"
				type="button"
			>
				Voeg toe aan winkelmand
			</button>
			<div class="flex flex-wrap gap-2 text-xs text-brand.light/70">
				<span class="rounded-full border border-white/15 px-3 py-1">{item.medium}</span>
				<span class="rounded-full border border-white/15 px-3 py-1">{item.country}</span>
				<span class="rounded-full border border-white/15 px-3 py-1">{item.mainstyle}</span>
				<span class="rounded-full border border-white/15 px-3 py-1">{item.style}</span>
			</div>
		</div>

		<div class="space-y-4">
			<div class="flex items-start justify-between gap-4">
				<div>
					<h1 class="text-3xl font-display text-white md:text-4xl">{item.artist}</h1>
					<p class="text-lg text-brand.light/75">{item.title}</p>
					<p class="text-brand.light/70">Prijs: {item.price}</p>
					<p class="text-brand.light/70">Medium: {item.medium} · Land: {item.country}</p>
					<p class="text-brand.light/70">Stijl: {item.mainstyle} / {item.style}</p>
				</div>
				<div class="flex flex-col items-end gap-2">
					<span class="rounded-full bg-brand.primary/20 px-3 py-1 text-xs font-semibold text-white ring-1 ring-brand.primary/50">
						{item.releaseYear}
					</span>
					<button
						type="button"
						class="rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:border-brand.primary transition"
						onclick={shareItem}
					>
						Deel
					</button>
					{#if shareStatus}
						<p class="text-xs text-brand.light/70">{shareStatus}</p>
					{/if}
				</div>
			</div>

			<div class="rounded-2xl border border-white/10 bg-brand.dark/60 p-4">
				<p class="text-sm text-brand.light/75">{item.description}</p>
			</div>

			<div class="rounded-2xl border border-white/10 bg-white/5 p-4">
				<h2 class="text-lg font-semibold text-white">Tracks</h2>
				<ul class="mt-2 space-y-1 text-sm text-brand.light/80">
					{#each item.tracks as track, index}
						<li>{index + 1}. {track}</li>
					{/each}
				</ul>
			</div>

			<div class="rounded-2xl border border-white/10 bg-white/5 p-4">
				<h3 class="text-md font-semibold text-white">Bestellen</h3>
				<p class="text-sm text-brand.light/75">Gebruik de winkelmand of bekijk de pagina "How to order" voor stappen.</p>
				<div class="mt-3 flex flex-wrap gap-2 text-sm">
					<a class="rounded-full bg-brand.primary px-4 py-2 text-white hover:bg-brand.primary/90 transition" href="/basket">Ga naar winkelmand</a>
					<a class="rounded-full border border-white/20 px-4 py-2 text-white/80 hover:text-white transition" href="/how-to-order">How to order</a>
				</div>
			</div>
		</div>
	</div>
</div>
