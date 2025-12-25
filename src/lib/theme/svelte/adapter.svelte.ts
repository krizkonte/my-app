import { ThemeEngine } from '../core/ThemeEngine';
import type { ThemeConfig, ThemeState, ColorScheme } from '../core/types';
import { themes, themes as staticThemes } from '$lib/theme/config/themes'; // Importar configuração legada

// Singleton Instance
// We define it outside to be shared
let engine: ThemeEngine;

function getPersistence() {
	if (typeof localStorage === 'undefined') return undefined;
	return {
		getItem: (k: string) => localStorage.getItem(k),
		setItem: (k: string, v: string) => localStorage.setItem(k, v)
	};
}

// Map static themes to Record format
const themeRecord: Record<string, ThemeConfig> = {};

// Migrate legacy format to new format if needed
// The current `themes` array in `$lib/config/themes` works as config source
staticThemes.forEach((t: any) => {
	themeRecord[t.id] = { ...t, type: 'static' };
});

const persistence = getPersistence();

// Initialize Engine with persistence values
engine = new ThemeEngine({
	themes: themeRecord,
	persistence,
	initialThemeId: persistence?.getItem('theme-id') || 'base',
	initialColorScheme: (persistence?.getItem('theme-scheme') as any) || 'system'
});

// Reactive State (Rune)
export const themeState = $state<ThemeState>(engine.getState());
export { themes };

// Subscribe to sync engine -> state
engine.subscribe((newState) => {
	// Mutate the rune granularly or replace
	themeState.themeId = newState.themeId;
	themeState.colorScheme = newState.colorScheme;
	themeState.effectiveScheme = newState.effectiveScheme;
});

// Expose Actions
export function setTheme(id: string) {
	engine.setTheme(id);
}

export function setColorScheme(scheme: ColorScheme) {
	engine.setColorScheme(scheme);
}

export function toggleColorScheme() {
	engine.toggleColorScheme();
}

export function toggleTheme() {
	const currentId = themeState.themeId;
	const themeIds = Object.keys(themeRecord);
	const currentIndex = themeIds.indexOf(currentId);
	const nextIndex = (currentIndex + 1) % themeIds.length;
	setTheme(themeIds[nextIndex]);
}

/**
 * Access to the raw engine if needed (e.g. to register dynamic themes)
 */
export function getThemeEngine() {
	return engine;
}

// Computed/Derived Helpers
export function getCurrentTheme(): ThemeConfig {
	return (
		engine.getThemeConfig(themeState.themeId) ||
		themeRecord['base'] ||
		themeRecord[Object.keys(themeRecord)[0]]
	);
}

export const activeTheme = {
	get id() {
		return themeState.themeId;
	},
	get isDark() {
		return themeState.effectiveScheme === 'dark';
	}
};
