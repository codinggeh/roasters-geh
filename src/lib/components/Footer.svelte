<script lang="ts">
	import { _ } from 'svelte-i18n';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-[var(--color-espresso-600)]/30 py-16">
	<div class="container mx-auto px-6">
		<!-- Main Footer Content -->
		<div class="flex flex-col items-center justify-center gap-8">
			<!-- Top Row: Logo, Github, Disclaimer, Copyright -->
			<div class="flex w-full flex-col items-center justify-between gap-8 md:flex-row md:gap-12">
				<!-- Logo & Tagline -->
				<div class="text-center md:text-left">
					<h3 class="font-heading text-2xl font-bold text-[var(--color-neon-gold)]">RoastersGeh</h3>
					<p class="mt-2 text-sm text-[var(--color-text-muted)]">
						{$_('footer.tagline')}
					</p>
				</div>

				<!-- Social Links - Center -->
				<div class="flex items-center justify-center gap-4">
					<a
						href={$_('developer.socials.github')}
						target="_blank"
						rel="noopener noreferrer"
						class="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-espresso-600)] transition-all hover:border-[var(--color-neon-gold)] hover:text-[var(--color-neon-gold)]"
						aria-label="RoastersGeh on GitHub"
						data-cursor-magnetic
					>
						<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path
								d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
							/>
						</svg>
					</a>

					<!-- Separator -->
					<span class="h-4 w-px bg-[var(--color-espresso-600)]"></span>

					<!-- Disclaimer link -->
					<a
						href="/disclaimer"
						class="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-neon-gold)] transition-colors uppercase tracking-widest"
						>{$_('nav.disclaimer')}</a
					>
				</div>

				<!-- Copyright -->
				<div class="text-center md:text-right">
					<p class="text-sm text-[var(--color-text-muted-soft)]">
						© {year} RoastersGeh. {$_('footer.rights')}.
					</p>
				</div>
			</div>

			<!-- Divider -->
			<div class="h-px w-full bg-[var(--color-espresso-600)]/20"></div>

			<!-- Crafted by codinggeh.com - SEO signature -->
			<div class="flex flex-col items-center gap-2 text-center">
				<p class="font-heading text-sm uppercase tracking-widest text-[var(--color-text-muted)]">
					{$_('developer.credit')}
					<a
						href="https://codinggeh.com"
						target="_blank"
						rel="noopener noreferrer author"
						class="font-bold text-[var(--color-neon-gold)] underline decoration-[var(--color-neon-gold)]/50 underline-offset-4 transition-colors hover:text-[var(--color-neon-gold)] hover:decoration-[var(--color-neon-gold)]"
						aria-label="codinggeh.com - SvelteKit Developer and Creative Frontend Engineer"
						>{$_('developer.name')}</a
					>
				</p>
				<p class="sr-only">
					{$_('developer.seoKeywords')}
				</p>
			</div>
		</div>
	</div>
</footer>
