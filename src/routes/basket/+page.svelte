<script>
	/** @param {string} priceStr */
	const formatPrice = (priceStr) => priceStr;
	/** @param {string} priceStr */
	const priceToNumber = (priceStr) => {
		const cleaned = priceStr.replace(/[^\d.,]/g, '').replace(',', '.');
		const value = parseFloat(cleaned);
		return Number.isFinite(value) ? value : 0;
	};
	const total = 0;
</script>

<div class="mx-auto max-w-4xl px-6 py-10 md:px-8 md:py-14 space-y-6">
	<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Winkelmand</p>
	<h1 class="text-3xl font-display text-white md:text-4xl">Shopping basket</h1>
	<p class="text-brand.light/70">Bekijk en beheer je selectie. Inhoud blijft lokaal bewaard.</p>

	<div class="rounded-3xl border border-white/10 bg-white/5 p-6 text-brand.light/70">
		Deze demo bevat geen winkelmand. Ga naar de catalogus om producten te bekijken.
	</div>
</div>
