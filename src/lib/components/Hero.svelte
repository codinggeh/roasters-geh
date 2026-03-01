<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';

	let heroSection: HTMLElement;
	let titleElement: HTMLHeadingElement;
	let subtitleElement: HTMLParagraphElement;
	let ctaElement: HTMLAnchorElement;
	let bgImage: HTMLDivElement;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		const isMobile = window.matchMedia('(max-width: 639px)').matches;

		// Create timeline for hero animations
		const tl = gsap.timeline({ delay: 0.5 });

		if (!isMobile) {
			// Split title into characters for reveal animation (desktop / larger screens)
			const titleText = titleElement.textContent || '';
			titleElement.innerHTML = '';
			titleText.split('').forEach((char) => {
				const span = document.createElement('span');
				span.textContent = char;
				span.style.display = 'inline-block';
				span.style.opacity = '0';
				span.style.transform = 'translateY(100%)';
				titleElement.appendChild(span);
			});

			const titleChars = titleElement.querySelectorAll('span');

			// Animate title characters
			tl.to(titleChars, {
				opacity: 1,
				y: 0,
				duration: 0.8,
				stagger: 0.03,
				ease: 'power3.out'
			});
		} else {
			// Simpler animation on mobile to keep natural line breaks
			tl.fromTo(
				titleElement,
				{ opacity: 0, y: 40 },
				{ opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
			);
		}

		// Animate subtitle
		tl.fromTo(
			subtitleElement,
			{ opacity: 0, y: 30 },
			{ opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
			'-=0.4'
		);

		// Animate CTA button
		tl.fromTo(
			ctaElement,
			{ opacity: 0, y: 20, scale: 0.9 },
			{ opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
			'-=0.3'
		);

		// Parallax effect on scroll
		gsap.to(bgImage, {
			yPercent: 30,
			ease: 'none',
			scrollTrigger: {
				trigger: heroSection,
				start: 'top top',
				end: 'bottom top',
				scrub: true
			}
		});

		// Fade out hero content on scroll
		gsap.to([titleElement, subtitleElement, ctaElement], {
			opacity: 0,
			y: -50,
			ease: 'none',
			scrollTrigger: {
				trigger: heroSection,
				start: 'center center',
				end: 'bottom top',
				scrub: true
			}
		});
	});
</script>

<section
	bind:this={heroSection}
	class="relative flex min-h-screen items-center justify-center overflow-hidden"
>
	<!-- Background Image with Parallax -->
	<div
		bind:this={bgImage}
		class="absolute inset-0 -z-10 scale-110"
	>
		<img
			src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1400"
			alt={$_('alt.heroImage')}
			class="h-full w-full object-cover"
			loading="eager"
			fetchpriority="high"
			decoding="async"
		/>
		<!-- Dark overlay -->
		<div class="absolute inset-0 bg-gradient-to-b from-[var(--color-charcoal)]/70 via-[var(--color-charcoal)]/50 to-[var(--color-charcoal)]"></div>
	</div>

	<!-- Hero Content -->
	<div class="container mx-auto px-6 text-center">
		<h1
			bind:this={titleElement}
			class="mb-6 font-heading text-5xl font-bold tracking-tight text-[var(--color-latte-white)] sm:text-6xl md:text-8xl lg:text-9xl"
		>
			{$_('hero.title')}
		</h1>

		<p
			bind:this={subtitleElement}
			class="mx-auto mb-10 max-w-2xl text-lg text-[var(--color-text-muted)] md:text-xl"
		>
			{$_('hero.subtitle')}
		</p>

		<a
			bind:this={ctaElement}
			href="#menu"
			class="group inline-flex items-center gap-3 rounded-full border-2 border-[var(--color-neon-gold)] bg-transparent px-8 py-4 font-heading text-sm font-semibold uppercase tracking-widest text-[var(--color-neon-gold)] transition-all hover:bg-[var(--color-neon-gold)] hover:text-[var(--color-charcoal)]"
			data-cursor-text="View"
		>
			{$_('hero.cta')}
			<svg
				class="h-4 w-4 transition-transform group-hover:translate-x-1"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
			</svg>
		</a>
	</div>

	<!-- Scroll indicator -->
	<div class="absolute bottom-10 left-1/2 -translate-x-1/2">
		<div class="flex flex-col items-center gap-2">
			<span class="font-heading text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
				{$_('hero.scrollLabel')}
			</span>
			<div class="h-16 w-px bg-gradient-to-b from-[var(--color-neon-gold)] to-transparent"></div>
		</div>
	</div>
</section>
