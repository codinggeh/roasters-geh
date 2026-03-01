<script lang="ts">
	import { page } from '$app/stores';
	import { _ } from 'svelte-i18n';
	import { onMount } from 'svelte';

	let container: HTMLDivElement;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const { default: gsap } = await import('gsap');

		gsap.fromTo(
			container,
			{ opacity: 0, y: 40 },
			{ opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
		);
	});
</script>

<svelte:head>
	<title>{$page.status} — RoastersGeh</title>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<div
	bind:this={container}
	class="flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center"
>
	<!-- Large 404 number -->
	<p class="font-heading text-[10rem] font-black leading-none text-[var(--color-espresso-700)] select-none md:text-[14rem]">
		{$page.status}
	</p>

	<!-- Coffee cup icon -->
	<div class="relative -mt-8 mb-8 flex items-center justify-center">
		<div class="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-espresso-600)] bg-[var(--color-espresso-800)]/60">
			<svg
				class="h-9 w-9 text-[var(--color-neon-gold)]"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M17 8h1a4 4 0 0 1 0 8h-1" />
				<path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
				<line x1="6" y1="2" x2="6" y2="4" />
				<line x1="10" y1="2" x2="10" y2="4" />
				<line x1="14" y1="2" x2="14" y2="4" />
			</svg>
		</div>
	</div>

	<!-- Message -->
	<h1 class="font-heading text-3xl font-black text-[var(--color-latte-white)] md:text-4xl">
		{#if $page.status === 404}
			Looks like this cup is empty.
		{:else}
			Something went wrong.
		{/if}
	</h1>

	<p class="mt-4 max-w-sm text-[var(--color-text-muted)] leading-relaxed">
		{#if $page.status === 404}
			The page you're looking for doesn't exist — but our coffee still does.
		{:else}
			{$page.error?.message ?? 'An unexpected error occurred. Please try again.'}
		{/if}
	</p>

	<!-- Divider -->
	<div class="my-10 h-px w-16 bg-[var(--color-neon-gold)]/40"></div>

	<!-- Back home button -->
	<a
		href="/"
		class="group inline-flex items-center gap-3 rounded-full border border-[var(--color-neon-gold)]/50 bg-transparent px-8 py-3 font-heading text-sm uppercase tracking-widest text-[var(--color-neon-gold)] transition-all duration-300 hover:bg-[var(--color-neon-gold)] hover:text-[var(--color-charcoal)]"
	>
		<svg
			class="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			viewBox="0 0 24 24"
			aria-hidden="true"
		>
			<path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
		</svg>
		Back to Home
	</a>
</div>
