<script>
	import { catalog } from '$lib/data/catalog.js';
	import { newsItems } from '$lib/data/news.js';

	const topReleases = catalog.slice(0, 3);
	const shows = [
		{ city: 'Amsterdam', venue: 'Paradiso', date: '12 Apr 2025' },
		{ city: 'Lisbon', venue: 'MusicBox', date: '20 Apr 2025' },
		{ city: 'Berlin', venue: 'Gretchen', date: '28 Apr 2025' }
	];

	/** @type {'news' | 'review'} */
	let activeNewsTab = 'news';

	/** @param {'news' | 'review'} type */
	const newsList = (type) => newsItems.filter((item) => item.type === type);
</script>

<div class="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-10 md:px-8 md:py-14 lg:gap-20">
	<section class="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-2xl shadow-black/40 md:px-10 md:py-16">
		<div class="absolute inset-0 opacity-40 blur-3xl bg-[radial-gradient(circle_at_20%_20%,#d22f27,transparent_35%),radial-gradient(circle_at_80%_0%,#f5a623,transparent_30%)]"></div>
		<div class="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
			<div class="space-y-6">
				<p class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-brand.light/70 ring-1 ring-white/10 backdrop-blur">
					Xango Music · Winkel voor wereldmuziek + distributie (XMD) + magazine (Xangoma)
				</p>
				<h1 class="text-4xl font-display font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
					Wereldmuziek, jazz, latin en grooves. Kleurpalet blijft, look is modern.
				</h1>
				<p class="max-w-2xl text-lg text-brand.light/80">
					Direct duidelijk: muziekwinkel voor wereldmuziek. Plus: distributietak (XMD) en magazine (Xangoma).
					Bekijk releases, blader door stijlen of lees nieuws en recensies.
				</p>
				<div class="flex flex-wrap gap-3">
					<a
						class="inline-flex items-center gap-2 rounded-full bg-brand.primary px-5 py-3 text-white font-semibold shadow-lg shadow-brand.primary/30 hover:-translate-y-0.5 transition"
						href="/catalog"
					>
						Catalogus bekijken
					</a>
					<a
						class="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-white/80 hover:text-white transition"
						href="/catalog?medium=vinyl"
					>
						Vinyl selectie
					</a>
					<a
						class="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-white/80 hover:text-white transition"
						href="https://www.facebook.com/XangoMusic"
						target="_blank"
						rel="noreferrer"
					>
						Facebook
					</a>
				</div>
				<div class="flex flex-wrap gap-2">
					<a class="rounded-full bg-brand.secondary/20 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:ring-white/30 transition" href="https://www.xmd.nl" target="_blank" rel="noreferrer">
						XMD · Distributie
					</a>
					<a class="rounded-full bg-brand.secondary/20 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 hover:ring-white/30 transition" href="https://www.xangomagazine.nl" target="_blank" rel="noreferrer">
						Xangoma · Magazine
					</a>
				</div>
			</div>
			<div class="relative">
				<div class="aspect-[4/5] overflow-hidden rounded-[28px] bg-white/10 ring-1 ring-white/10 backdrop-blur">
					<img src="/placeholder/artist.svg" alt="Artist" class="h-full w-full object-cover" />
				</div>
				<div class="absolute -bottom-6 -left-6 rounded-2xl bg-brand.dark px-4 py-3 shadow-xl shadow-black/40 ring-1 ring-white/10">
					<p class="text-xs uppercase tracking-[0.25em] text-white/60">Nieuw album</p>
					<p class="text-lg font-semibold text-white">Desert Groove · out now</p>
				</div>
			</div>
		</div>
	</section>

	<section class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
		<div class="rounded-3xl border border-white/10 bg-brand.dark/60 p-6 shadow-inner shadow-black/40">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Altijd in beeld</p>
			<h2 class="mt-2 text-2xl font-display text-white">Snel naar catalogus</h2>
			<p class="mt-2 text-brand.light/75">
				Bladerfunctie via dropdown: "View all records" en "Vinyl". Gebruik de zoekbalk bovenaan om direct te
				zoeken in artiest, titel, stijl of land.
			</p>
			<div class="mt-4 flex flex-wrap gap-3">
				<a class="rounded-full bg-brand.primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand.primary/90 transition" href="/catalog">
					View all records
				</a>
				<a class="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:text-white transition" href="/catalog?medium=vinyl">
					Vinyl
				</a>
				<a class="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:text-white transition" href="/news">
					News & recensies
				</a>
			</div>
		</div>
		<div class="rounded-3xl border border-white/10 bg-white/90 px-6 py-5 text-black shadow-lg shadow-black/30">
			<p class="text-xs uppercase tracking-[0.3em] text-black/60">Tekst in zwart</p>
			<h3 class="mt-2 text-xl font-semibold">Wat is Xango?</h3>
			<p class="mt-2 text-sm leading-relaxed">
				Xango Music is een muziekwinkel voor wereldmuziek met distributie (XMD) en magazine (Xangoma). De site
				behoudt de kleuren, maar oogt moderner en mobielvriendelijk. Catalogus, nieuws en recensies staan
				centraal.
			</p>
		</div>
	</section>

	<section id="releases" class="space-y-6">
		<div class="flex items-center justify-between gap-4 flex-wrap">
			<div>
				<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Catalogus</p>
				<h2 class="text-2xl font-display text-white md:text-3xl">Nieuwste releases</h2>
			</div>
			<a href="/catalog" class="text-sm font-semibold text-brand.light/80 hover:text-white transition">View all records</a>
		</div>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each topReleases as release}
				<article class="group rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-brand.primary/70">
					<div class="aspect-square overflow-hidden rounded-xl bg-black/30">
						<img
							src={release.cover}
							alt={`${release.artist} - ${release.title}`}
							class="h-full w-full object-cover transition group-hover:scale-105"
						/>
					</div>
					<div class="mt-4 flex items-start justify-between gap-3">
						<div>
							<p class="text-white font-semibold">{release.artist}</p>
							<p class="text-sm text-brand.light/70">{release.title} · {release.medium}</p>
							<p class="text-sm text-brand.light/60">{release.country} · {release.mainstyle} / {release.style}</p>
							<p class="text-sm text-brand.light/70 mt-1">{release.price}</p>
						</div>
						<a class="rounded-full bg-brand.primary/90 px-3 py-1 text-xs font-semibold text-white hover:bg-brand.primary transition" href={`/catalog/${release.slug}`}>
							Details
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section id="shows" class="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/40 lg:grid-cols-[1fr_1.1fr]">
		<div class="space-y-3">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Agenda</p>
			<h2 class="text-2xl font-display text-white">Shows</h2>
			<p class="text-brand.light/75">Live optredens en instores. Meer data volgen.</p>
			<a class="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-white/40 transition" href="/news">
				Nieuws & updates
			</a>
		</div>
		<div class="grid gap-3">
			{#each shows as show}
				<div class="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
					<div>
						<p class="text-white font-semibold">{show.city}</p>
						<p class="text-sm text-brand.light/60">{show.venue}</p>
					</div>
					<p class="text-sm text-brand.light/80">{show.date}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
		<div class="rounded-3xl border border-white/10 bg-brand.dark/60 p-6 shadow-inner shadow-black/40">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">News & recensies</p>
			<div class="mt-2 flex gap-2 rounded-full bg-white/5 p-1 text-sm ring-1 ring-white/10">
				<button
					class={`w-1/2 rounded-full px-3 py-2 font-semibold transition ${activeNewsTab === 'news' ? 'bg-brand.primary text-white' : 'text-brand.light/80'}`}
					onclick={() => (activeNewsTab = 'news')}
				>
					News
				</button>
				<button
					class={`w-1/2 rounded-full px-3 py-2 font-semibold transition ${activeNewsTab === 'review' ? 'bg-brand.primary text-white' : 'text-brand.light/80'}`}
					onclick={() => (activeNewsTab = 'review')}
				>
					Recensies
				</button>
			</div>
			<div class="mt-4 grid gap-3">
				{#each newsList(activeNewsTab) as item}
					<a class="group rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-brand.primary/60" href={item.link}>
						<p class="text-xs uppercase tracking-[0.2em] text-brand.light/60">{item.date}</p>
						<p class="mt-1 text-white font-semibold">{item.title}</p>
						<p class="text-sm text-brand.light/70">{item.snippet}</p>
					</a>
				{/each}
			</div>
		</div>
		<div class="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/40">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Facebook</p>
			<h3 class="mt-2 text-2xl font-display text-white">Volg Xango Music</h3>
			<p class="mt-2 text-brand.light/75">Belangrijk kanaal; in de nieuwe stijl maar met dezelfde inhoud.</p>
			<a
				class="mt-4 inline-flex items-center gap-3 rounded-2xl bg-brand.primary px-4 py-3 text-white shadow-lg shadow-brand.primary/30 hover:bg-brand.primary/90 transition"
				href="https://www.facebook.com/XangoMusic"
				target="_blank"
				rel="noreferrer"
			>
				<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
					<path d="M13.397 20.997v-7.196h2.412l.36-2.8h-2.772V9.018c0-.81.225-1.36 1.386-1.36h1.48V5.166A19.306 19.306 0 0 0 14.21 5c-2.135 0-3.597 1.303-3.597 3.697v2.067H8.21v2.8h2.403v7.433a10.012 10.012 0 0 0 2.784 0Z" />
				</svg>
				Ga naar Facebook
			</a>
		</div>
	</section>

	<section class="grid gap-10 rounded-3xl border border-white/10 bg-brand.dark/60 p-8 shadow-inner shadow-black/40 lg:grid-cols-[1fr_1.1fr]">
		<div class="space-y-4">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Over</p>
			<h3 class="text-2xl font-display text-white md:text-3xl">Label & verhaal</h3>
			<p class="text-brand.light/75">
				Xango Music curates world, jazz en crossover. Deze site behoudt de vertrouwde kleuren maar verwijdert
				verouderde kaders. Duidelijke CTA's naar catalogus, vinyl en nieuws.
			</p>
			<div class="flex flex-wrap gap-2 text-sm text-brand.light/70">
				<span class="rounded-full border border-white/15 px-3 py-1">Wereldmuziek</span>
				<span class="rounded-full border border-white/15 px-3 py-1">Jazz</span>
				<span class="rounded-full border border-white/15 px-3 py-1">Latin</span>
				<span class="rounded-full border border-white/15 px-3 py-1">Grooves</span>
			</div>
		</div>
		<div class="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-brand.primary/60 via-brand.secondary/70 to-brand.primary/60 p-[1px]">
			<div class="h-full w-full rounded-[18px] bg-brand.dark/80 p-6">
				<h4 class="text-white text-lg font-semibold">Highlights</h4>
				<ul class="mt-4 space-y-3 text-brand.light/80">
					<li>• Sticky nav met logo, slogan, zoekfunctie en share-knop.</li>
					<li>• Dropdown “Catalogus” met View all records en Vinyl.</li>
					<li>• News-tab voor nieuws + recensies, Facebook call-out.</li>
					<li>• Detail: “memo” heet nu “Tracks” (zie catalog detail pagina).</li>
				</ul>
			</div>
		</div>
	</section>

	<section id="newsletter" class="rounded-3xl border border-white/10 bg-white/5 px-6 py-8 shadow-lg shadow-black/40 md:flex md:items-center md:justify-between md:gap-6">
		<div class="space-y-2">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Nieuwsbrief</p>
			<h3 class="text-2xl font-display text-white">Blijf op de hoogte</h3>
			<p class="text-brand.light/70">Nieuwe releases, reviews en shows direct in je inbox.</p>
		</div>
		<form class="mt-4 flex w-full flex-col gap-3 md:mt-0 md:w-auto md:flex-row">
			<input
				class="w-full rounded-full bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 ring-1 ring-white/15 focus:ring-brand.primary focus:outline-none md:w-72"
				placeholder="Emailadres"
			/>
			<button class="rounded-full bg-brand.primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand.primary/90 transition">
				Aanmelden
			</button>
		</form>
	</section>
</div>
