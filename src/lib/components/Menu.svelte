<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';

	let menuSection: HTMLElement;
	let titleElement: HTMLHeadingElement;
	let subtitleElement: HTMLParagraphElement;
	let menuItems: HTMLDivElement[] = [];
	let beansImage: HTMLDivElement;

	interface MenuItem {
		key: 'espresso' | 'cappuccino' | 'pourOver' | 'coldBrew';
		price: string;
	}

	const menuData: MenuItem[] = [
		{ key: 'espresso', price: '$4.50' },
		{ key: 'cappuccino', price: '$5.50' },
		{ key: 'pourOver', price: '$6.00' },
		{ key: 'coldBrew', price: '$5.00' }
	];

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Split title
		const titleText = titleElement.textContent || '';
		titleElement.innerHTML = '';
		titleText.split('').forEach((char) => {
			const span = document.createElement('span');
			span.textContent = char === ' ' ? '\u00A0' : char;
			span.style.display = 'inline-block';
			span.style.opacity = '0';
			span.style.transform = 'translateY(100%)';
			titleElement.appendChild(span);
		});

		const titleChars = titleElement.querySelectorAll('span');

		// Title animation
		gsap.to(titleChars, {
			opacity: 1,
			y: 0,
			duration: 0.6,
			stagger: 0.02,
			ease: 'power3.out',
			scrollTrigger: {
				trigger: titleElement,
				start: 'top 80%',
				toggleActions: 'play none none reverse'
			}
		});

		// Subtitle animation
		gsap.fromTo(
			subtitleElement,
			{ opacity: 0, y: 30 },
			{
				opacity: 1,
				y: 0,
				duration: 0.6,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: subtitleElement,
					start: 'top 85%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Menu items animation
		menuItems.forEach((item, index) => {
			gsap.fromTo(
				item,
				{
					opacity: 0,
					x: index % 2 === 0 ? -50 : 50
				},
				{
					opacity: 1,
					x: 0,
					duration: 0.8,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: item,
						start: 'top 85%',
						toggleActions: 'play none none reverse'
					}
				}
			);
		});

		// Beans image parallax
		if (beansImage) {
			gsap.to(beansImage, {
				yPercent: -20,
				rotation: 5,
				ease: 'none',
				scrollTrigger: {
					trigger: menuSection,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			});
		}
	});
</script>

<section
	bind:this={menuSection}
	id="menu"
	class="relative overflow-hidden py-32 lg:py-40"
>
	<!-- Background beans image -->
	<div
		bind:this={beansImage}
		class="absolute -right-20 top-20 -z-10 h-[500px] w-[500px] opacity-20"
	>
		<img
			src="https://images.unsplash.com/photo-1552802613-2550cb5f6b28?auto=format&fit=crop&q=80&w=1000"
			alt=""
			class="h-full w-full rounded-full object-cover"
			loading="lazy"
			decoding="async"
		/>
	</div>

	<div class="container mx-auto px-6">
		<!-- Header -->
		<div class="mb-20 text-center">
			<h2
				bind:this={titleElement}
				class="mb-4 overflow-hidden font-heading text-5xl font-bold text-[var(--color-neon-gold)] md:text-6xl lg:text-7xl"
			>
				{$_('menu.title')}
			</h2>
			<p
				bind:this={subtitleElement}
				class="text-lg text-[var(--color-text-muted)]"
			>
				{$_('menu.subtitle')}
			</p>
		</div>

		<!-- Menu Items -->
		<div class="mx-auto max-w-4xl">
			{#each menuData as item, index (item.key)}
				<div
					bind:this={menuItems[index]}
					class="group relative border-b border-[var(--color-espresso-600)]/30 py-8 transition-colors hover:border-[var(--color-neon-gold)]/50"
				>
					<div class="flex items-center justify-between">
						<div class="flex-1">
							<h3 class="font-heading text-2xl font-semibold transition-colors group-hover:text-[var(--color-neon-gold)] md:text-3xl">
								{$_(`menu.items.${item.key}.name`)}
							</h3>
							<p class="mt-2 text-[var(--color-text-muted)]">
								{$_(`menu.items.${item.key}.description`)}
							</p>
						</div>
						<div class="ml-8 flex items-center gap-6">
							<span class="font-heading text-2xl font-bold text-[var(--color-neon-gold)] md:text-3xl">
								{item.price}
							</span>
							<button
								class="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-neon-gold)]/30 opacity-0 transition-all group-hover:opacity-100 hover:border-[var(--color-neon-gold)] hover:bg-[var(--color-neon-gold)] hover:text-[var(--color-charcoal)]"
								aria-label={$_('menu.addToOrderLabel')}
								data-cursor-magnetic
							>
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
								</svg>
							</button>
						</div>
					</div>

					<!-- Hover line indicator -->
					<div class="absolute bottom-0 left-0 h-px w-0 bg-[var(--color-neon-gold)] transition-all duration-500 group-hover:w-full"></div>
				</div>
			{/each}
		</div>
	</div>
</section>
