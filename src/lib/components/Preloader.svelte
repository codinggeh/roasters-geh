<script lang="ts">
	import { onMount, createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher<{ complete: void }>();

	let preloaderContainer: HTMLDivElement;
	let coffeeLevel: HTMLDivElement;
	let percentageText: HTMLSpanElement;
	let logoText: HTMLHeadingElement;
	let progress = 0;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const isSmallScreen = window.matchMedia('(max-width: 640px)').matches;

		// Skip preloader untuk user yang tidak nyaman dengan animasi
		// dan untuk layar kecil (mobile) agar LCP lebih cepat
		if (prefersReducedMotion || isSmallScreen) {
			dispatch('complete');
			return;
		}

		const { default: gsap } = await import('gsap');

		const tl = gsap.timeline({
			onComplete: () => {
				gsap.to(preloaderContainer, {
					yPercent: -100,
					duration: 0.8,
					ease: 'power3.inOut',
					onComplete: () => {
						dispatch('complete');
					}
				});
			}
		});

		// Animate coffee pour (filling up) - dipercepat untuk mengurangi blocking awal
		tl.to(coffeeLevel, {
			scaleY: 1,
			duration: 1,
			ease: 'power1.inOut'
		});

		// Animate percentage counter - disesuaikan durasi
		tl.to(
			{ value: 0 },
			{
				value: 100,
				duration: 1,
				ease: 'power1.inOut',
				onUpdate: function () {
					progress = Math.round(this.targets()[0].value);
					if (percentageText) {
						percentageText.textContent = `${progress}%`;
					}
				}
			},
			'<'
		);

		// Animate logo reveal
		tl.fromTo(
			logoText,
			{
				opacity: 0,
				y: 30
			},
			{
				opacity: 1,
				y: 0,
				duration: 0.6,
				ease: 'power2.out'
			},
			'-=0.5'
		);

		// Pause before exit
		tl.to({}, { duration: 0.2 });
	});
</script>

<div
	bind:this={preloaderContainer}
	class="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[var(--color-charcoal)]"
>
	<!-- Coffee cup container -->
	<div
		class="relative mb-8 h-40 w-24 overflow-hidden rounded-b-3xl border-4 border-[var(--color-espresso-600)] bg-[var(--color-espresso-800)]"
	>
		<!-- Coffee liquid -->
		<div
			bind:this={coffeeLevel}
			class="absolute inset-x-0 bottom-0 origin-bottom bg-gradient-to-t from-[var(--color-espresso-900)] via-[var(--color-espresso-700)] to-[var(--color-neon-gold)]"
			style="height: 100%; transform: scaleY(0);"
		>
			<!-- Coffee surface shine -->
			<div
				class="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[var(--color-neon-gold-light)]/30 to-transparent"
			></div>
			<!-- Bubble effect -->
			<div
				class="absolute left-1/4 top-2 h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-neon-gold-light)]/50"
			></div>
			<div
				class="absolute right-1/3 top-4 h-1 w-1 animate-pulse rounded-full bg-[var(--color-neon-gold-light)]/40"
				style="animation-delay: 0.5s;"
			></div>
		</div>
		<!-- Cup handle -->
		<div
			class="absolute -right-6 top-1/4 h-16 w-6 rounded-r-full border-4 border-l-0 border-[var(--color-espresso-600)]"
		></div>
	</div>

	<!-- Percentage counter -->
	<span
		bind:this={percentageText}
		class="font-heading text-6xl font-bold tracking-tighter text-[var(--color-neon-gold)]"
	>
		0%
	</span>

	<!-- Logo text -->
	<h1
		bind:this={logoText}
		class="mt-4 font-heading text-2xl font-medium tracking-widest text-[var(--color-latte-white)] opacity-0"
	>
		ROASTERS GEH
	</h1>
</div>
