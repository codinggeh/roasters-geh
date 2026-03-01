<script lang="ts">
	import { locale, _ } from 'svelte-i18n';

	type Language = 'en' | 'id';

	let currentLanguage: Language = 'en';

	locale.subscribe((value) => {
		if (value === 'en' || value === 'id') {
			currentLanguage = value;
		}
	});

	function toggleLanguage() {
		locale.set(currentLanguage === 'en' ? 'id' : 'en');
	}
</script>

<button
	onclick={toggleLanguage}
	class="group relative z-50 flex h-12 items-center gap-2 rounded-full border border-[var(--color-neon-gold)]/30 bg-transparent px-4 transition-all hover:border-[var(--color-neon-gold)] hover:bg-[var(--color-neon-gold)]/10"
	aria-label={$_(currentLanguage === 'en' ? 'aria.languageSwitchToId' : 'aria.languageSwitchToEn')}
	data-cursor-magnetic
>
	<span
		class="font-heading text-sm font-medium transition-colors {currentLanguage === 'en' ? 'text-[var(--color-neon-gold)]' : 'opacity-50'}"
	>
		EN
	</span>
	<span class="opacity-30">/</span>
	<span
		class="font-heading text-sm font-medium transition-colors {currentLanguage === 'id' ? 'text-[var(--color-neon-gold)]' : 'opacity-50'}"
	>
		ID
	</span>
</button>
