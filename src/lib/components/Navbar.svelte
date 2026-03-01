<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';
	import LanguageToggle from './LanguageToggle.svelte';

	let navbar: HTMLElement;
	let isScrolled = false;
	let isMenuOpen = false;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Hide/show navbar on scroll
		ScrollTrigger.create({
			start: 'top top',
			end: 99999,
			onUpdate: (self) => {
				const scrollY = self.scroll();
				isScrolled = scrollY > 100;

				if (self.direction === -1) {
					// Scrolling up
					gsap.to(navbar, {
						y: 0,
						duration: 0.3,
						ease: 'power2.out'
					});
				} else if (scrollY > 200) {
					// Scrolling down
					gsap.to(navbar, {
						y: -100,
						duration: 0.3,
						ease: 'power2.out'
					});
				}
			}
		});

		// Initial animation
		gsap.fromTo(
			navbar,
			{ y: -100, opacity: 0 },
			{ y: 0, opacity: 1, duration: 0.8, delay: 3, ease: 'power2.out' }
		);
	});
</script>

<header
	bind:this={navbar}
	class="fixed left-0 right-0 top-0 z-50 transition-all duration-300 {isScrolled
		? 'bg-[var(--color-charcoal)]/80 backdrop-blur-lg'
		: ''}"
>
	<nav class="container mx-auto flex items-center justify-between px-6 py-4">
		<!-- Logo -->
		<a href="/" class="font-heading text-xl font-bold text-[var(--color-neon-gold)]"> RG </a>

		<!-- Desktop Navigation Links -->
		<ul class="hidden items-center gap-8 md:flex">
			<li>
				<a
					href="/"
					class="font-heading text-sm uppercase tracking-widest transition-colors hover:text-[var(--color-neon-gold)]"
				>
					{$_('nav.home')}
				</a>
			</li>
			<li>
				<a
					href="#about"
					class="font-heading text-sm uppercase tracking-widest transition-colors hover:text-[var(--color-neon-gold)]"
				>
					{$_('nav.about')}
				</a>
			</li>
			<li>
				<a
					href="#menu"
					class="font-heading text-sm uppercase tracking-widest transition-colors hover:text-[var(--color-neon-gold)]"
				>
					{$_('nav.menu')}
				</a>
			</li>
			<li>
				<a
					href="#contact"
					class="font-heading text-sm uppercase tracking-widest transition-colors hover:text-[var(--color-neon-gold)]"
				>
					{$_('nav.contact')}
				</a>
			</li>
		</ul>

		<!-- Controls -->
		<div class="flex items-center gap-3">
			<LanguageToggle />

			<!-- Mobile menu button -->
			<button
				type="button"
				class="inline-flex items-center justify-center rounded-full border border-[var(--color-neon-gold)] p-2 text-[var(--color-neon-gold)] md:hidden"
				aria-label={$_('nav.toggle')}
				aria-expanded={isMenuOpen}
				on:click={() => (isMenuOpen = !isMenuOpen)}
			>
				<span class="sr-only">{$_('nav.toggle')}</span>
				{#if isMenuOpen}
					<!-- Close icon -->
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-4 w-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 6l12 12M6 18L18 6"
						/>
					</svg>
				{:else}
					<!-- Hamburger icon -->
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-4 w-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					</svg>
				{/if}
			</button>
		</div>
	</nav>

	<!-- Mobile Navigation -->
	{#if isMenuOpen}
		<div class="border-t border-white/10 bg-[var(--color-charcoal)]/95 md:hidden">
			<nav class="container mx-auto px-6 py-4">
				<ul class="flex flex-col gap-3">
					<li>
						<a
							href="/"
							class="block font-heading text-sm uppercase tracking-widest text-[var(--color-latte-white)] transition-colors hover:text-[var(--color-neon-gold)]"
							on:click={() => (isMenuOpen = false)}
						>
							{$_('nav.home')}
						</a>
					</li>
					<li>
						<a
							href="#about"
							class="block font-heading text-sm uppercase tracking-widest text-[var(--color-latte-white)] transition-colors hover:text-[var(--color-neon-gold)]"
							on:click={() => (isMenuOpen = false)}
						>
							{$_('nav.about')}
						</a>
					</li>
					<li>
						<a
							href="#menu"
							class="block font-heading text-sm uppercase tracking-widest text-[var(--color-latte-white)] transition-colors hover:text-[var(--color-neon-gold)]"
							on:click={() => (isMenuOpen = false)}
						>
							{$_('nav.menu')}
						</a>
					</li>
					<li>
						<a
							href="#contact"
							class="block font-heading text-sm uppercase tracking-widest text-[var(--color-latte-white)] transition-colors hover:text-[var(--color-neon-gold)]"
							on:click={() => (isMenuOpen = false)}
						>
							{$_('nav.contact')}
						</a>
					</li>
				</ul>
			</nav>
		</div>
	{/if}
</header>
