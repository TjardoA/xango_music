<script>
	import '../app.css';
	import favicon from '$lib/assets/xango_logo.png';
	import xangoLogo from '$lib/assets/xango_logo.png';
	import { browser } from '$app/environment';

	let { children } = $props();
	let showCatalogMenu = $state(false);
	let showMobileMenu = $state(false);
	let showMobileCatalog = $state(false);
	let theme = $state('dark');

	/** @param {'dark' | 'light'} nextTheme */
	const applyTheme = (nextTheme) => {
		theme = nextTheme;
		if (!browser) return;
		document.documentElement.dataset.theme = nextTheme;
		localStorage.setItem('theme', nextTheme);
	};

	$effect.pre(() => {
		if (!browser) return;
		const stored = localStorage.getItem('theme');
		const storedTheme = stored === 'light' || stored === 'dark' ? stored : null;
		const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
		applyTheme(storedTheme ?? (prefersLight ? 'light' : 'dark'));
	});

	const toggleTheme = () => applyTheme(theme === 'dark' ? 'light' : 'dark');

	const closeCatalogMenu = () => (showCatalogMenu = false);
	const closeMobileMenu = () => {
		showMobileMenu = false;
		showMobileCatalog = false;
	};
	const toggleMobileMenu = () => {
		showCatalogMenu = false;
		showMobileCatalog = false;
		showMobileMenu = !showMobileMenu;
	};
	const toggleMobileCatalog = () => (showMobileCatalog = !showMobileCatalog);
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

			<nav class="hidden items-center gap-3 text-sm text-white/90 lg:flex">
				<a class="rounded-full px-3 py-2 hover:text-white transition" href="/">Home</a>
				<div class="relative">
					<button
						class="flex items-center gap-1 rounded-full px-3 py-2 hover:text-white transition"
						onclick={() => (showCatalogMenu = !showCatalogMenu)}
						aria-expanded={showCatalogMenu}
						aria-haspopup="true"
					>
						Catalogus
						<span class="text-white/80">▼</span>
					</button>
					{#if showCatalogMenu}
						<div class="absolute left-0 mt-2 w-44 rounded-xl border border-white/10 bg-brand.dark/95 p-2 shadow-xl shadow-black/40">
							<a class="block rounded-lg px-3 py-2 text-sm hover:bg-white/10" href="/catalog" onclick={closeCatalogMenu}>View all records</a>
							<a class="block rounded-lg px-3 py-2 text-sm hover:bg-white/10" href="/catalog?medium=vinyl" onclick={closeCatalogMenu}>Vinyl</a>
							<a class="block rounded-lg px-3 py-2 text-sm hover:bg-white/10" href="/catalog?medium=cd" onclick={closeCatalogMenu}>CD</a>
						</div>
					{/if}
				</div>
				<a class="rounded-full px-3 py-2 hover:text-white transition" href="/news">News & recensies</a>
			</nav>

			<form action="/catalog" method="get" class="ml-auto hidden items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-white focus-within:border-white/60 lg:flex">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z" />
				</svg>
				<input
					class="ml-2 bg-transparent text-sm placeholder:text-white/80 focus:outline-none text-white"
					type="search"
					name="q"
					placeholder="Zoek catalogus"
				/>
			</form>

			<div class="hidden items-center gap-2 lg:flex">
				<a class="rounded-full border border-white/40 px-3 py-2 text-xs font-semibold text-white hover:border-white hover:text-white transition" href="https://www.facebook.com/XangoMusic" target="_blank" rel="noreferrer">Facebook</a>
				<a class="rounded-full border border-white/40 px-3 py-2 text-xs font-semibold text-white hover:border-white hover:text-white transition" href="/basket">Winkelmand</a>
				<button
					type="button"
					class="flex items-center gap-2 rounded-full border border-white/40 px-3 py-2 text-xs font-semibold text-white hover:border-white transition"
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
			<div class="ml-auto flex items-center gap-2 lg:hidden">
				<button
					type="button"
					class="flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-white shadow-sm shadow-black/30"
					onclick={toggleTheme}
					aria-label="Wissel tussen licht en donker"
				>
					{#if theme === 'dark'}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12Zm0 2.25a.75.75 0 0 1 .75.75v1.25a.75.75 0 1 1-1.5 0V21a.75.75 0 0 1 .75-.75Zm0-16.5a.75.75 0 0 1-.75-.75V1.75a.75.75 0 1 1 1.5 0V3a.75.75 0 0 1-.75.75Zm9 7.5a.75.75 0 0 1 .75.75c0 .414-.336.75-.75.75h-1.25a.75.75 0 0 1 0-1.5H21Zm-16.5 0a.75.75 0 0 1 .75.75c0 .414-.336.75-.75.75H3a.75.75 0 0 1 0-1.5h1.5Zm12.02 6.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm-12.02-12.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm12.02-1.06a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Zm-12.02 12.02a.75.75 0 0 1 1.06 0l.884.884a.75.75 0 1 1-1.06 1.06l-.884-.884a.75.75 0 0 1 0-1.06Z" />
						</svg>
					{:else}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path d="M21.03 13.61a8.75 8.75 0 0 1-10.64-10.4.75.75 0 0 0-1.16-.73A10.25 10.25 0 1 0 21.76 15.5a.75.75 0 0 0-.73-1.1c-.25.01-.5.01-.75.01-.42 0-.84-.03-1.25-.08Z" />
						</svg>
					{/if}
				</button>
				<button
					type="button"
					class="flex items-center justify-center rounded-full border border-white/15 bg-brand.primary/90 p-2 text-white shadow-sm shadow-black/30"
					onclick={toggleMobileMenu}
					aria-expanded={showMobileMenu}
					aria-controls="mobile-menu"
					aria-label={showMobileMenu ? 'Sluit menu' : 'Open menu'}
				>
					{#if showMobileMenu}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="m18 6-12 12m0-12 12 12" />
						</svg>
					{:else}
						<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="M4 7.5h16M4 12h16M4 16.5h16" />
						</svg>
					{/if}
				</button>
			</div>
		</div>
		<div class="mx-auto flex max-w-6xl items-center gap-2 px-4 pb-3 lg:hidden">
			<form action="/catalog" method="get" class="flex w-full items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-brand.light focus-within:border-brand.primary/70">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
					<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z" />
				</svg>
				<input
					class="ml-2 flex-1 bg-transparent text-sm placeholder:text-white/50 focus:outline-none text-brand.light"
					type="search"
					name="q"
					placeholder="Zoek catalogus"
				/>
				<button type="submit" class="rounded-full bg-brand.primary px-3 py-1 text-xs font-semibold text-white">Zoek</button>
			</form>
		</div>
		{#if showMobileMenu}
			<div id="mobile-menu" class="mx-auto max-w-6xl px-4 pb-4 md:hidden">
				<div class="rounded-2xl border border-white/10 bg-surface p-4 text-fg shadow-lg shadow-black/40 backdrop-blur">
					<nav class="flex flex-col gap-2 text-sm text-fg">
						<a class="rounded-xl bg-white/0 px-3 py-2 font-semibold text-fg hover:bg-white/10 transition" href="/" onclick={closeMobileMenu}>Home</a>
						<div class="rounded-xl border border-white/10 bg-surface-strong p-3">
							<button
								type="button"
								class="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-fg"
								aria-expanded={showMobileCatalog}
								onclick={toggleMobileCatalog}
							>
								<span>Catalogus</span>
								<span class="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-fg-soft">
									Vinyl & CD
									<svg xmlns="http://www.w3.org/2000/svg" class={`h-3 w-3 transition-transform ${showMobileCatalog ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
										<path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
									</svg>
								</span>
							</button>
							{#if showMobileCatalog}
								<div class="mt-3 flex flex-col gap-2 text-sm">
									<a class="rounded-lg bg-white/0 px-3 py-2 text-fg hover:bg-white/10 transition" href="/catalog" onclick={closeMobileMenu}>Alle releases</a>
									<a class="rounded-lg bg-white/0 px-3 py-2 text-fg hover:bg-white/10 transition" href="/catalog?medium=vinyl" onclick={closeMobileMenu}>Vinyl</a>
									<a class="rounded-lg bg-white/0 px-3 py-2 text-fg hover:bg-white/10 transition" href="/catalog?medium=cd" onclick={closeMobileMenu}>CD</a>
									<a class="rounded-lg bg-white/0 px-3 py-2 text-fg hover:bg-white/10 transition" href="/catalog?medium=dvd" onclick={closeMobileMenu}>DVD</a>
								</div>
							{/if}
						</div>
						<a class="rounded-xl bg-white/0 px-3 py-2 font-semibold text-fg hover:bg-white/10 transition" href="/news" onclick={closeMobileMenu}>News & recensies</a>
						<a class="rounded-xl bg-white/0 px-3 py-2 font-semibold text-fg hover:bg-white/10 transition" href="/basket" onclick={closeMobileMenu}>Winkelmand</a>
					</nav>
					<div class="mt-4 grid grid-cols-2 gap-2">
						<a class="rounded-xl border border-white/10 bg-surface px-3 py-2 text-center text-xs font-semibold text-fg hover:bg-white/10 transition" href="https://www.facebook.com/XangoMusic" target="_blank" rel="noreferrer" onclick={closeMobileMenu}>Facebook</a>
						<a class="rounded-xl border border-white/10 bg-surface px-3 py-2 text-center text-xs font-semibold text-fg hover:bg-white/10 transition" href="https://www.xmd.nl" target="_blank" rel="noreferrer" onclick={closeMobileMenu}>XMD</a>
					</div>
				</div>
			</div>
		{/if}
	</header>

	<main class="pb-14">
		{@render children()}
	</main>
</div>
