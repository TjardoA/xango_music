<script>
	import '../app.css';
	import favicon from '$lib/assets/xango_logo.png';
	import xangoLogo from '$lib/assets/xango_logo.png';
	import { browser } from '$app/environment';

	let { children } = $props();
	let showCatalogMenu = $state(false);
	let shareStatus = $state('');
	let theme = $state('dark');

	const applyTheme = (nextTheme) => {
		theme = nextTheme;
		if (!browser) return;
		document.documentElement.dataset.theme = nextTheme;
		localStorage.setItem('theme', nextTheme);
	};

	$effect.pre(() => {
		if (!browser) return;
		const stored = localStorage.getItem('theme');
		const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
		applyTheme(stored ?? (prefersLight ? 'light' : 'dark'));
	});

	const toggleTheme = () => applyTheme(theme === 'dark' ? 'light' : 'dark');

	const handleShare = async () => {
		try {
			if (browser && navigator.share) {
				await navigator.share({
					title: 'Xango Music',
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

<svelte:head>
	<title>Xango Music</title>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div
	class={`app-shell min-h-screen ${
		theme === 'dark'
			? 'bg-gradient-to-b from-brand.dark via-black to-brand.dark text-brand.light'
			: 'bg-gradient-to-b from-[#f8f1e7] via-[#f3e2cf] to-[#f8f1e7] text-[#1b150f]'
	}`}
	data-theme={theme}
>
	<header class="sticky top-0 z-30 border-b border-white/10 bg-brand.dark/80 backdrop-blur supports-[backdrop-filter]:bg-brand.dark/70">
		<div class="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 md:px-6">
			<a href="/" class="flex items-center gap-3">
				<img src={xangoLogo} alt="Xango Music logo" class="h-12 w-12 rounded-xl bg-white/90 p-1.5 shadow-md shadow-brand.primary/30 ring-1 ring-brand.primary/40" />
				<div>
					<p class="text-[11px] uppercase tracking-[0.3em] text-brand.light/70">Xango Music</p>
					<p class="text-sm font-semibold text-white">Wereldmuziek winkel & distributie</p>
				</div>
			</a>

			<nav class="hidden items-center gap-3 text-sm text-brand.light/80 md:flex">
				<a class="rounded-full px-3 py-2 hover:text-white transition" href="/">Home</a>
				<div class="relative">
					<button
						class="flex items-center gap-1 rounded-full px-3 py-2 hover:text-white transition"
						onclick={() => (showCatalogMenu = !showCatalogMenu)}
						aria-expanded={showCatalogMenu}
						aria-haspopup="true"
					>
						Catalogus
						<span class="text-white/60">▼</span>
					</button>
					{#if showCatalogMenu}
						<div class="absolute left-0 mt-2 w-44 rounded-xl border border-white/10 bg-brand.dark/95 p-2 shadow-xl shadow-black/40">
							<a class="block rounded-lg px-3 py-2 text-sm hover:bg-white/10" href="/catalog">View all records</a>
							<a class="block rounded-lg px-3 py-2 text-sm hover:bg-white/10" href="/catalog?medium=vinyl">Vinyl</a>
						</div>
					{/if}
				</div>
				<a class="rounded-full px-3 py-2 hover:text-white transition" href="/news">News & recensies</a>
			</nav>

			<form action="/catalog" method="get" class="ml-auto hidden items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus-within:border-brand.primary/70 md:flex">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z" />
				</svg>
				<input
					class="ml-2 bg-transparent text-sm placeholder:text-white/50 focus:outline-none"
					type="search"
					name="q"
					placeholder="Zoek catalogus"
				/>
			</form>

			<div class="hidden items-center gap-2 md:flex">
				<a class="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white hover:border-brand.primary hover:text-white transition" href="https://www.facebook.com/XangoMusic" target="_blank" rel="noreferrer">Facebook</a>
				<a class="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white hover:border-brand.primary hover:text-white transition" href="https://www.xmd.nl" target="_blank" rel="noreferrer">XMD</a>
				<a class="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white hover:border-brand.primary hover:text-white transition" href="https://www.xangomagazine.nl" target="_blank" rel="noreferrer">Xangoma</a>
				<button
					type="button"
					class="rounded-full bg-brand.primary px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-brand.primary/30 hover:bg-brand.primary/90 transition"
					onclick={handleShare}
				>
					Deel
				</button>
				<button
					type="button"
					class="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white hover:border-brand.primary transition"
					onclick={toggleTheme}
					aria-label="Wissel tussen licht en donker"
				>
					{#if theme === 'dark'}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12Zm0 2.25a.75.75 0 0 1 .75.75v1.25a.75.75 0 1 1-1.5 0V21a.75.75 0 0 1 .75-.75Zm0-16.5a.75.75 0 0 1-.75-.75V1.75a.75.75 0 1 1 1.5 0V3a.75.75 0 0 1-.75.75Zm9 7.5a.75.75 0 0 1 .75.75c0 .414-.336.75-.75.75h-1.25a.75.75 0 0 1 0-1.5H21Zm-16.5 0a.75.75 0 0 1 .75.75c0 .414-.336.75-.75.75H3a.75.75 0 0 1 0-1.5h1.5Zm12.02 6.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm-12.02-12.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 0 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm12.02-1.06a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm-12.02 12.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Z" />
						</svg>
					{:else}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path d="M21.03 13.61a8.75 8.75 0 0 1-10.64-10.4.75.75 0 0 0-1.16-.73A10.25 10.25 0 1 0 21.76 15.5a.75.75 0 0 0-.73-1.1c-.25.01-.5.01-.75.01-.42 0-.84-.03-1.25-.08Z" />
						</svg>
					{/if}
				</button>
			</div>
		</div>
		<div class="mx-auto flex max-w-6xl items-center gap-2 px-4 pb-3 md:hidden">
			<form action="/catalog" method="get" class="flex w-full items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus-within:border-brand.primary/70">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z" />
				</svg>
				<input
					class="ml-2 flex-1 bg-transparent text-sm placeholder:text-white/50 focus:outline-none"
					type="search"
					name="q"
					placeholder="Zoek catalogus"
				/>
				<button type="submit" class="rounded-full bg-brand.primary px-3 py-1 text-xs font-semibold text-white">Zoek</button>
			</form>
		</div>
		{#if shareStatus}
			<div class="mx-auto max-w-6xl px-4 pb-3 text-sm text-brand.light/80">{shareStatus}</div>
		{/if}
	</header>

	<main class="pb-14">
		{@render children()}
	</main>
</div>
