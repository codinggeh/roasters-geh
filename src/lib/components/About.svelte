<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';

	let aboutSection: HTMLElement;
	let titleElement: HTMLHeadingElement;
	let descriptionElement: HTMLParagraphElement;
	let storyElement: HTMLParagraphElement;
	let imageContainer: HTMLDivElement;
	let image: HTMLImageElement;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Split title into words for reveal animation
		const titleText = titleElement.textContent || '';
		titleElement.innerHTML = '';
		titleText.split(' ').forEach((word) => {
			const span = document.createElement('span');
			span.textContent = word + ' ';
			span.style.display = 'inline-block';
			span.style.opacity = '0';
			span.style.transform = 'translateY(100%)';
			titleElement.appendChild(span);
		});

		const titleWords = titleElement.querySelectorAll('span');

		// Title reveal
		gsap.to(titleWords, {
			opacity: 1,
			y: 0,
			duration: 0.8,
			stagger: 0.1,
			ease: 'power3.out',
			scrollTrigger: {
				trigger: titleElement,
				start: 'top 80%',
				toggleActions: 'play none none reverse'
			}
		});

		// Description reveal
		gsap.fromTo(
			descriptionElement,
			{ opacity: 0, y: 40 },
			{
				opacity: 1,
				y: 0,
				duration: 0.8,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: descriptionElement,
					start: 'top 85%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Story reveal
		gsap.fromTo(
			storyElement,
			{ opacity: 0, y: 40 },
			{
				opacity: 1,
				y: 0,
				duration: 0.8,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: storyElement,
					start: 'top 85%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Image reveal with clip-path
		gsap.fromTo(
			imageContainer,
			{ clipPath: 'inset(100% 0 0 0)' },
			{
				clipPath: 'inset(0% 0 0 0)',
				duration: 1.2,
				ease: 'power3.inOut',
				scrollTrigger: {
					trigger: imageContainer,
					start: 'top 75%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Image parallax
		gsap.to(image, {
			yPercent: 20,
			ease: 'none',
			scrollTrigger: {
				trigger: aboutSection,
				start: 'top bottom',
				end: 'bottom top',
				scrub: true
			}
		});
	});
</script>

<section
	bind:this={aboutSection}
	id="about"
	class="relative py-32 lg:py-40"
>
	<div class="container mx-auto px-6">
		<div class="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
			<!-- Text Content -->
			<div class="order-2 lg:order-1">
				<h2
					bind:this={titleElement}
					class="mb-8 overflow-hidden font-heading text-5xl font-bold text-[var(--color-neon-gold)] md:text-6xl lg:text-7xl"
				>
					{$_('about.title')}
				</h2>

				<p
					bind:this={descriptionElement}
					class="mb-6 text-lg leading-relaxed text-[var(--color-text-muted)] md:text-xl"
				>
					{$_('about.description')}
				</p>

				<p
					bind:this={storyElement}
					class="text-lg leading-relaxed text-[var(--color-text-muted-soft)]"
				>
					{$_('about.story')}
				</p>

				<!-- Decorative line -->
				<div class="mt-10 h-px w-24 bg-[var(--color-neon-gold)]"></div>
			</div>

			<!-- Image -->
			<div class="order-1 lg:order-2">
				<div
					bind:this={imageContainer}
					class="relative aspect-[4/5] overflow-hidden rounded-2xl"
				>
					<img
						bind:this={image}
						src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=1000"
						alt={$_('alt.aboutImage')}
						class="h-[120%] w-full object-cover"
						data-cursor-text="View"
						loading="lazy"
						decoding="async"
					/>
					<!-- Overlay gradient -->
					<div class="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/30 to-transparent"></div>
				</div>
			</div>
		</div>
	</div>

	<!-- Background decorative element (hidden on mobile to avoid overflow) -->
	<div class="absolute left-0 top-1/2 -z-10 hidden h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-neon-gold)]/5 blur-3xl md:block"></div>
</section>
