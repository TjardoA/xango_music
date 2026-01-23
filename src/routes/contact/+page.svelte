<script>
	const contacts = [
		{
			title: 'Kantoor',
			lines: ['Vleutenseweg 227', '3532 HD Utrecht', 'Nederland']
		},
		{
			title: 'Warehouse',
			lines: ['Berenkoog 53 C', '1822 BN Alkmaar', 'Nederland']
		}
	];

	const companyInfo = [
		{ label: 'Handelsnaam', value: 'Xango World Music Records' },
		{ label: 'KvK (Utrecht)', value: '30.141.836' },
		{ label: 'BTW', value: 'NL805889255B01' }
	];

	const founderStory =
		'Arnulf den Boesterd startte Xango Music als hobby, gedreven door zijn liefde voor muziek. Inmiddels is het een label en distributeur die vinyl, cd’s en dvd’s levert in de Benelux en wereldwijd online artiesten een podium geeft.';
</script>

<div class="mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-14 space-y-8">
	<section class="rounded-3xl border border-white/10 bg-brand.dark/70 p-6 shadow-xl shadow-black/40">
		<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Contact</p>
		<h1 class="mt-2 text-3xl font-display text-white md:text-4xl">Neem contact op</h1>
		<p class="mt-2 text-brand.light/70">
			Xango Music · local music from all over the world. Bereik ons voor vragen, distributie of pers.
		</p>
		<div class="mt-4 flex flex-wrap gap-3 text-sm text-brand.light/80">
			<a class="rounded-full border border-white/15 px-3 py-1 hover:border-brand.primary transition" href="mailto:info@xangomusic.com">info@xangomusic.com</a>
			<a class="rounded-full border border-white/15 px-3 py-1 hover:border-brand.primary transition" href="mailto:arnulf@xangomusic.com">arnulf@xangomusic.com</a>
			<a class="rounded-full border border-white/15 px-3 py-1 hover:border-brand.primary transition" href="tel:+31626026360">+31 (0) 6 260 263 60</a>
		</div>
	</section>

	<section class="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
		<div class="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30">
			<p class="text-xs uppercase tracking-[0.3em] text-brand.light/60">Locaties</p>
			<div class="grid gap-3 sm:grid-cols-2">
				{#each contacts as contact}
					<div class="rounded-2xl border border-white/10 bg-brand.dark/60 p-4">
						<p class="text-sm font-semibold text-white">{contact.title}</p>
						{#each contact.lines as line}
							<p class="text-sm text-brand.light/75">{line}</p>
						{/each}
					</div>
				{/each}
			</div>
			<div class="grid gap-2 rounded-2xl border border-white/10 bg-brand.dark/60 p-4 sm:grid-cols-2 sm:gap-3">
				<div>
					<p class="text-sm font-semibold text-white">Contactpersoon</p>
					<p class="text-sm text-brand.light/75">Arnulf den Boesterd</p>
					<p class="text-sm text-brand.light/75">e: arnulf@xangomusic.com</p>
					<p class="text-sm text-brand.light/75">t: +31 (0) 6 260 263 60</p>
				</div>
				<div>
					<p class="text-sm font-semibold text-white">Algemeen</p>
					<p class="text-sm text-brand.light/75">info@xangomusic.com</p>
					<p class="text-sm text-brand.light/75">www.xangomusic.com</p>
				</div>
			</div>
			<div class="grid gap-2 rounded-2xl border border-white/10 bg-brand.dark/60 p-4 sm:grid-cols-3 sm:gap-3">
				{#each companyInfo as item}
					<div>
						<p class="text-xs uppercase tracking-[0.2em] text-brand.light/60">{item.label}</p>
						<p class="text-sm font-semibold text-white">{item.value}</p>
					</div>
				{/each}
			</div>
		</div>

		<div class="rounded-3xl border border-white/10 bg-gradient-to-br from-brand.primary/70 via-brand.secondary/70 to-brand.primary/70 p-[1px] shadow-xl shadow-black/40">
			<div class="h-full rounded-[22px] bg-brand.dark/80 p-6 flex flex-col gap-4">
				<p class="text-xs uppercase tracking-[0.3em] text-brand.light/70">Xango Music</p>
				<h2 class="text-2xl font-display text-white">Local music from all over the world</h2>
				<p class="text-sm text-brand.light/80">{founderStory}</p>
				<div class="rounded-2xl border border-white/10 bg-white/5 p-4">
					<p class="text-sm text-brand.light/75">
						Ons kantoor is in Utrecht; het distributiecentrum in Alkmaar bedient winkels in de Benelux en online
						luisteraars wereldwijd met bijzondere muziek.
					</p>
				</div>
				<div class="grid grid-cols-2 gap-2 text-sm text-brand.light/80">
					<a class="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:border-brand.primary transition" href="https://twitter.com/XangoMusic" target="_blank" rel="noreferrer">Twitter</a>
					<a class="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:border-brand.primary transition" href="https://www.linkedin.com/in/arnulf-den-boesterd-13732031/" target="_blank" rel="noreferrer">LinkedIn</a>
					<a class="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:border-brand.primary transition" href="https://www.xangomusic.com" target="_blank" rel="noreferrer">xangomusic.com</a>
					<a class="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:border-brand.primary transition" href="https://www.facebook.com/XangoMusic" target="_blank" rel="noreferrer">Facebook</a>
				</div>
			</div>
		</div>
	</section>
</div>
