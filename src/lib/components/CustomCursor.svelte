<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	let cursorOuter: HTMLDivElement;
	let cursorInner: HTMLDivElement;
	let cursorText: HTMLSpanElement;
	let isVisible = false;
	let isHovering = false;
	let mouseX = 0;
	let mouseY = 0;

	onMount(async () => {
		if (!browser) return;

		// Check for touch device
		const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
		if (isTouchDevice) return;

		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const { default: gsap } = await import('gsap');

		isVisible = true;

		const onMouseMove = (e: MouseEvent) => {
			mouseX = e.clientX;
			mouseY = e.clientY;

			gsap.to(cursorInner, {
				x: mouseX,
				y: mouseY,
				duration: 0.1,
				ease: 'power2.out'
			});

			gsap.to(cursorOuter, {
				x: mouseX,
				y: mouseY,
				duration: 0.3,
				ease: 'power2.out'
			});
		};

		const onMouseEnterInteractive = (e: Event) => {
			const target = e.currentTarget as HTMLElement;
			isHovering = true;

			gsap.to(cursorOuter, {
				scale: 2.5,
				duration: 0.3,
				ease: 'power2.out'
			});

			gsap.to(cursorInner, {
				scale: 0,
				duration: 0.3,
				ease: 'power2.out'
			});

			if (target.dataset.cursorText) {
				cursorText.textContent = target.dataset.cursorText;
				gsap.to(cursorText, {
					opacity: 1,
					duration: 0.2
				});
			}
		};

		const onMouseLeaveInteractive = () => {
			isHovering = false;

			gsap.to(cursorOuter, {
				scale: 1,
				duration: 0.3,
				ease: 'power2.out'
			});

			gsap.to(cursorInner, {
				scale: 1,
				duration: 0.3,
				ease: 'power2.out'
			});

			gsap.to(cursorText, {
				opacity: 0,
				duration: 0.2
			});
		};

		// Add magnetic effect
		const onMouseMoveInteractive = (e: MouseEvent) => {
			const target = e.currentTarget as HTMLElement;
			const rect = target.getBoundingClientRect();
			const centerX = rect.left + rect.width / 2;
			const centerY = rect.top + rect.height / 2;
			const deltaX = (e.clientX - centerX) * 0.2;
			const deltaY = (e.clientY - centerY) * 0.2;

			gsap.to(target, {
				x: deltaX,
				y: deltaY,
				duration: 0.3,
				ease: 'power2.out'
			});
		};

		const onMouseLeaveReset = (e: Event) => {
			const target = e.currentTarget as HTMLElement;
			gsap.to(target, {
				x: 0,
				y: 0,
				duration: 0.3,
				ease: 'power2.out'
			});
		};

		document.addEventListener('mousemove', onMouseMove);

		// Setup interactive elements
		const setupInteractiveElements = () => {
			const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover]');
			interactiveElements.forEach((el) => {
				el.addEventListener('mouseenter', onMouseEnterInteractive);
				el.addEventListener('mouseleave', onMouseLeaveInteractive);
			});

			const magneticElements = document.querySelectorAll('[data-cursor-magnetic]');
			magneticElements.forEach((el) => {
				el.addEventListener('mousemove', onMouseMoveInteractive as (e: Event) => void);
				el.addEventListener('mouseleave', onMouseLeaveReset);
			});
		};

		// Initial setup and observe for new elements
		setupInteractiveElements();

		const observer = new MutationObserver(() => {
			setupInteractiveElements();
		});

		observer.observe(document.body, {
			childList: true,
			subtree: true
		});

		return () => {
			document.removeEventListener('mousemove', onMouseMove);
			observer.disconnect();
		};
	});
</script>

{#if isVisible}
	<div
		bind:this={cursorOuter}
		class="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-difference transition-colors"
		class:border-[var(--color-neon-gold)]={!isHovering}
		class:border-white={isHovering}
		style="width: 40px; height: 40px;"
	>
		<span
			bind:this={cursorText}
			class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-medium text-white opacity-0"
		></span>
	</div>
	<div
		bind:this={cursorInner}
		class="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-neon-gold)] mix-blend-difference"
	></div>
{/if}
