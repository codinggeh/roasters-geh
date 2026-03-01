<script lang="ts">
	import '$lib/i18n';
	import { _ } from 'svelte-i18n';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import '../app.css';
	import { CustomCursor, Preloader } from '$lib/components';

	const SITE_URL = 'https://roasters-geh.netlify.app';
	const PERSON_SAME_AS = ['https://github.com/codinggeh/roasters-geh'];

	function getJsonLdGraph() {
		const pageUrl = typeof $page?.url?.href === 'string' ? $page.url.href : SITE_URL;
		return [
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				name: 'RoastersGeh',
				url: SITE_URL,
				publisher: { '@id': `${SITE_URL}/#person` }
			},
			{
				'@type': 'WebPage',
				'@id': `${pageUrl}#webpage`,
				url: pageUrl,
				name: 'RoastersGeh | Engineered by codinggeh.com',
				isPartOf: { '@id': `${SITE_URL}/#website` }
			},
			{
				'@type': 'Person',
				'@id': `${SITE_URL}/#person`,
				name: 'codinggeh.com',
				url: SITE_URL,
				sameAs: PERSON_SAME_AS
			}
		];
	}

	let { children } = $props();
	let isLoading = $state(true);
	let lenisInstance: unknown | null = null;

	onMount(async () => {
		if (!browser) return;

		// Hormati prefers-reduced-motion dan hindari inisialisasi animasi berat
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('lenis'),
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Initialize Lenis smooth scrolling
		lenisInstance = new Lenis({
			duration: 1.2,
			easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			orientation: 'vertical',
			gestureOrientation: 'vertical',
			smoothWheel: true
		});

		// Connect Lenis to GSAP ScrollTrigger
		lenisInstance.on('scroll', ScrollTrigger.update);

		gsap.ticker.add((time) => {
			(lenisInstance as any)?.raf(time * 1000);
		});

		gsap.ticker.lagSmoothing(0);

		return () => {
			(lenisInstance as any)?.destroy();
		};
	});

	function handlePreloaderComplete() {
		isLoading = false;
	}
</script>

<svelte:head>
	<title>{$_('meta.title')}</title>
	<meta name="description" content={$_('meta.description')} />
	<meta name="robots" content="index, follow" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={$_('meta.title')} />
	<meta property="og:description" content={$_('meta.description')} />
	<meta property="og:url" content={typeof $page?.url?.href === 'string' ? $page.url.href : 'https://roasters-geh.netlify.app'} />
	<meta property="og:site_name" content="RoastersGeh | codinggeh.com" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={$_('meta.title')} />
	<meta name="twitter:description" content={$_('meta.description')} />
	{@html `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': getJsonLdGraph() })}<\/script>`}
</svelte:head>

{#if isLoading}
	<Preloader on:complete={handlePreloaderComplete} />
{/if}

<CustomCursor />

<div class:opacity-0={isLoading} class="transition-opacity duration-500">
	{@render children()}
</div>
