<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';
	let gallerySection: HTMLElement;
	let imageContainer: HTMLDivElement;
	let image: HTMLImageElement;
	let overlayText: HTMLDivElement;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Image reveal animation
		gsap.fromTo(
			imageContainer,
			{ clipPath: 'inset(0 100% 0 0)' },
			{
				clipPath: 'inset(0 0% 0 0)',
				duration: 1.5,
				ease: 'power3.inOut',
				scrollTrigger: {
					trigger: imageContainer,
					start: 'top 70%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Parallax on image
		gsap.to(image, {
			scale: 1.1,
			ease: 'none',
			scrollTrigger: {
				trigger: gallerySection,
				start: 'top bottom',
				end: 'bottom top',
				scrub: true
			}
		});

		// Overlay text animation
		gsap.fromTo(
			overlayText,
			{ opacity: 0, y: 50 },
			{
				opacity: 1,
				y: 0,
				duration: 1,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: gallerySection,
					start: 'top 50%',
					toggleActions: 'play none none reverse'
				}
			}
		);
	});
</script>

<section
	bind:this={gallerySection}
	class="relative h-screen overflow-hidden"
>
	<div
		bind:this={imageContainer}
		class="absolute inset-0"
	>
		<img
			bind:this={image}
			src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=2000"
			alt={$_('alt.galleryImage')}
			class="h-full w-full object-cover"
			loading="lazy"
			decoding="async"
		/>
		<!-- Overlay -->
		<div class="absolute inset-0 bg-[var(--color-charcoal)]/60"></div>
	</div>

	<!-- Overlay content -->
	<div
		bind:this={overlayText}
		class="absolute inset-0 flex items-center justify-center"
	>
		<div class="text-center">
			<p class="mb-4 font-heading text-sm uppercase tracking-[0.3em] text-[var(--color-neon-gold)]">
				{$_('gallery.eyebrow')}
			</p>
			<h2 class="font-heading text-4xl font-bold text-[var(--color-latte-white)] md:text-6xl lg:text-7xl">
				{$_('gallery.titleLine1')}<br />
				<span class="text-[var(--color-neon-gold)]">{$_('gallery.titleHighlight')}</span>
			</h2>
			<div class="mt-8 flex justify-center gap-8">
				<div>
<p class="font-heading text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
				{$_('gallery.hoursLabel')}
					</p>
					<p class="mt-2 font-heading text-lg">
						{$_('gallery.hoursValue')}
					</p>
				</div>
				<div class="h-12 w-px bg-[var(--color-latte-white)]/20"></div>
				<div>
<p class="font-heading text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
					{$_('gallery.locationLabel')}
					</p>
					<p class="mt-2 font-heading text-lg">
						{$_('gallery.locationValue')}
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
