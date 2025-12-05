<script>
	import { newsItems } from '$lib/data/news.js';

	const news = newsItems.filter((item) => item.type === 'news');
	const reviews = newsItems.filter((item) => item.type === 'review');
</script>

<div class="mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-14">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Nieuws & recensies</p>
			<h1 class="text-3xl font-display text-white md:text-4xl">Updates</h1>
			<p class="text-brand.light/70">Berichten zoals Facebook, plus recensies in één overzicht.</p>
		</div>
		<a class="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-white/40 transition" href="https://www.facebook.com/XangoMusic" target="_blank" rel="noreferrer">
			Facebook
		</a>
	</div>

	<div class="mt-8 grid gap-6 lg:grid-cols-2">
		<section class="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/40">
			<h2 class="text-xl font-display text-white">News</h2>
			<div class="mt-4 space-y-3">
				{#each news as item}
					<article class="rounded-2xl border border-white/10 bg-brand.dark/60 px-4 py-3">
						<p class="text-xs uppercase tracking-[0.2em] text-brand.light/60">{item.date}</p>
						<h3 class="text-white font-semibold">{item.title}</h3>
						<p class="text-sm text-brand.light/75">{item.snippet}</p>
						<a class="text-sm font-semibold text-brand.secondary hover:text-white" href={item.link}>Lees meer</a>
					</article>
				{/each}
			</div>
		</section>

		<section class="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/40">
			<h2 class="text-xl font-display text-white">Recensies</h2>
			<div class="mt-4 space-y-3">
				{#each reviews as item}
					<article class="rounded-2xl border border-white/10 bg-brand.dark/60 px-4 py-3">
						<p class="text-xs uppercase tracking-[0.2em] text-brand.light/60">{item.date}</p>
						<h3 class="text-white font-semibold">{item.title}</h3>
						<p class="text-sm text-brand.light/75">{item.snippet}</p>
						<a class="text-sm font-semibold text-brand.secondary hover:text-white" href={item.link}>Lees meer</a>
					</article>
				{/each}
			</div>
		</section>
	</div>
</div>
