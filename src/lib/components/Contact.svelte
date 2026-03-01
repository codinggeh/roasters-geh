<script lang="ts">
	import { onMount } from 'svelte';
	import { _ } from 'svelte-i18n';

	let contactSection: HTMLElement;
	let titleElement: HTMLHeadingElement;
	let formContainer: HTMLDivElement;

	onMount(async () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return;

		const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
			import('gsap'),
			import('gsap/dist/ScrollTrigger')
		]);

		gsap.registerPlugin(ScrollTrigger);

		// Title animation
		gsap.fromTo(
			titleElement,
			{ opacity: 0, y: 50 },
			{
				opacity: 1,
				y: 0,
				duration: 0.8,
				ease: 'power3.out',
				scrollTrigger: {
					trigger: titleElement,
					start: 'top 80%',
					toggleActions: 'play none none reverse'
				}
			}
		);

		// Form container animation
		gsap.fromTo(
			formContainer,
			{ opacity: 0, y: 30 },
			{
				opacity: 1,
				y: 0,
				duration: 0.8,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: formContainer,
					start: 'top 85%',
					toggleActions: 'play none none reverse'
				}
			}
		);
	});
</script>

<section
	bind:this={contactSection}
	id="contact"
	class="relative py-32 lg:py-40"
>
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-2xl text-center">
			<h2
				bind:this={titleElement}
				class="mb-8 font-heading text-5xl font-bold text-[var(--color-neon-gold)] md:text-6xl"
			>
				{$_('contact.title')}
			</h2>

			<div bind:this={formContainer}>
				<p class="mb-10 text-lg text-[var(--color-text-muted)]">
					{$_('contact.description')}
				</p>

				<form class="space-y-6 text-left">
					<div class="grid gap-6 md:grid-cols-2">
						<div>
							<label for="name" class="mb-2 block font-heading text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
								{$_('contact.form.nameLabel')}
							</label>
							<input
								type="text"
								id="name"
								name="name"
								class="w-full border-b border-[var(--color-espresso-600)] bg-transparent px-0 py-3 transition-colors focus:border-[var(--color-neon-gold)] focus:outline-none"
								placeholder={$_('contact.form.namePlaceholder')}
							/>
						</div>
						<div>
							<label for="email" class="mb-2 block font-heading text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
								{$_('contact.form.emailLabel')}
							</label>
							<input
								type="email"
								id="email"
								name="email"
								class="w-full border-b border-[var(--color-espresso-600)] bg-transparent px-0 py-3 transition-colors focus:border-[var(--color-neon-gold)] focus:outline-none"
								placeholder={$_('contact.form.emailPlaceholder')}
							/>
						</div>
					</div>

					<div>
						<label for="message" class="mb-2 block font-heading text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
							{$_('contact.form.messageLabel')}
						</label>
						<textarea
							id="message"
							name="message"
							rows="4"
							class="w-full resize-none border-b border-[var(--color-espresso-600)] bg-transparent px-0 py-3 transition-colors focus:border-[var(--color-neon-gold)] focus:outline-none"
							placeholder={$_('contact.form.messagePlaceholder')}
						></textarea>
					</div>

					<div class="pt-4 text-center">
						<button
							type="submit"
							class="inline-flex items-center gap-3 rounded-full border-2 border-[var(--color-neon-gold)] bg-transparent px-10 py-4 font-heading text-sm font-semibold uppercase tracking-widest text-[var(--color-neon-gold)] transition-all hover:bg-[var(--color-neon-gold)] hover:text-[var(--color-charcoal)]"
							data-cursor-magnetic
						>
							{$_('contact.form.submit')}
							<svg
								class="h-4 w-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
							</svg>
						</button>
					</div>
				</form>
			</div>
		</div>
	</div>

	<!-- Background decorative element (hidden on mobile to avoid overflow) -->
	<div class="absolute right-0 top-1/2 -z-10 hidden h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-neon-gold)]/5 blur-3xl md:block"></div>
</section>
