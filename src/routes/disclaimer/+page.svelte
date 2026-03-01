<script lang="ts">
	import { _ } from 'svelte-i18n';
</script>

<svelte:head>
	<title>Disclaimer & Acknowledgements | RoastersGeh</title>
	<meta
		name="description"
		content="Disclaimer and Acknowledgements for RoastersGeh — a portfolio project by codinggeh.com."
	/>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<div class="min-h-screen pt-28 pb-32 px-4 md:px-8 max-w-screen-md mx-auto">
	<a
		href="/"
		class="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-neon-gold)] transition-colors mb-8 inline-block"
	>
		{$_('disclaimer.backLabel')}
	</a>

	<h1 class="font-heading text-3xl md:text-5xl font-black mb-10 text-[var(--color-neon-gold)]">
		{$_('disclaimer.heading')}
	</h1>

	<div
		class="space-y-8 text-[var(--color-text-muted)] leading-relaxed rounded-2xl border border-white/5 bg-[var(--color-espresso-800)]/30 p-6 md:p-10 shadow-2xl"
	>
		<!-- Intro -->
		<section>
			<p class="text-lg text-[var(--color-latte-white)]">
				{$_('disclaimer.intro')}
			</p>
			<p class="mt-4">{$_('disclaimer.introNote')}</p>
		</section>

		<hr class="border-white/5" />

		<!-- Assets & Content -->
		<section>
			<h2 class="text-xl font-bold text-[var(--color-latte-white)] mb-3 flex items-center gap-2">
				<svg
					class="w-5 h-5 text-[var(--color-neon-gold)]"
					fill="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path
						d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"
					/>
				</svg>
				{$_('disclaimer.contentTitle')}
			</h2>
			<p>{$_('disclaimer.contentBody')}</p>
		</section>

		<!-- Purpose -->
		<section>
			<h2 class="text-xl font-bold text-[var(--color-latte-white)] mb-3 flex items-center gap-2">
				<svg
					class="w-5 h-5 text-[var(--color-neon-gold)]"
					fill="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path
						d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
					/>
				</svg>
				{$_('disclaimer.purposeTitle')}
			</h2>
			<p>{$_('disclaimer.purposeBody')}</p>
		</section>

		<hr class="border-white/5" />

		<!-- Developer -->
		<section
			class="flex flex-col items-center sm:flex-row sm:justify-between sm:items-end gap-6 pt-2"
		>
			<div>
				<h2
					class="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2"
				>
					{$_('disclaimer.developerLabel')}
				</h2>
				<p class="text-[var(--color-latte-white)] font-medium">
					{$_('disclaimer.developerBuiltBy')}
				</p>
				<p class="text-sm mt-1">{$_('disclaimer.developerSubtitle')}</p>
			</div>
			<div class="flex gap-4">
				<!-- GitHub -->
				<a
					href={$_('developer.socials.github')}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-espresso-600)] transition-all hover:border-[var(--color-neon-gold)] hover:text-[var(--color-neon-gold)]"
					aria-label={$_('aria.github')}
				>
					<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path
							d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
						/>
					</svg>
				</a>
			</div>
		</section>
	</div>
</div>
