import type { ThemeEngine } from './ThemeEngine';
import type { ThemeConfig, EffectiveTheme } from './types';

export class ThemeDomDriver {
	private engine: ThemeEngine;
	private unsubscribe: () => void;

	constructor(engine: ThemeEngine) {
		this.engine = engine;

		// Subscribe to engine changes
		this.unsubscribe = this.engine.subscribe((state) => {
			if (typeof document === 'undefined') return;
			const config = this.engine.getThemeConfig(state.themeId);
			if (config) {
				this.applyTheme(config, state.effectiveScheme);
			}
		});
	}

	public destroy() {
		this.unsubscribe();
	}

	private applyTheme(config: ThemeConfig, scheme: EffectiveTheme) {
		const html = document.documentElement;

		// 1. Set ID Attribute
		// Used by static CSS selectors: :root[data-theme="Simples"]
		html.setAttribute('data-theme', config.id);
		// Legacy support for V3/V4 CSS
		html.setAttribute('data-brand', config.id);

		// 2. Set Scheme Class
		// Used by Tailwind dark mode or :root.dark
		html.classList.remove('light', 'dark');
		html.classList.add(scheme);

		// 3. Dynamic Tokens (CSS Variables)

		// ALWAYS clear previous variables first to prevent stale values from persisting.
		// This ensures fallbacks work if specific tokens are removed.
		this.clearCssVariables();

		if (config.tokens) {
			this.injectCssVariables(config.tokens);
		}

		// 4. Handle Fonts
		// Ideally we would have a FontManager class, but for now we do it here briefly.
		// Real implementation should track what is loaded to avoid duplicates/FOUC.
		// For now, let's just assume svelte:head or standard <link> management logic elsewhere
		// or implement a simple one here.
		// (Skipping complex font loader for this iteration to match existing scope)

		// 5. Handle Legacy Contrast Attributes & Metadata
		// Clean existing
		const intents = ['brand', 'neutral', 'danger', 'success', 'warning', 'info', 'default']; // Added default
		intents.forEach((i) => html.removeAttribute(`data-${i}-contrast`));

		if (config.solidContrast) {
			Object.entries(config.solidContrast).forEach(([key, val]) => {
				html.setAttribute(`data-${key}-contrast`, val as string);
			});
		}
	}

	private injectCssVariables(tokens: Record<string, string | number>) {
		const html = document.documentElement;
		Object.entries(tokens).forEach(([key, val]) => {
			html.style.setProperty(key, String(val));
		});
	}

	private clearCssVariables() {
		// This is tricky without a list of "managed keys".
		// For now, if we assume we only set style on :root for themes, we remove attribute?
		// Too aggressive. Better: we assume dynamic themes set specific keys.
		// TODO: Implement a tracking mechanism for dirty keys if needed.
		document.documentElement.removeAttribute('style');
	}
}
