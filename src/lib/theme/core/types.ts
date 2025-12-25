export type ColorScheme = 'light' | 'dark' | 'system';
export type EffectiveTheme = 'light' | 'dark';

export interface ThemeTokenMap {
	[key: string]: string | number;
}

export interface ThemeConfig {
	id: string;
	name?: string;
	type: 'static' | 'dynamic';

	// Font loading
	fonts: string[];

	// CSS Variable Overrides (Dynamic)
	tokens?: ThemeTokenMap;

	// Legacy/Static Configs (to be migrated/supported)
	iconFill?: number;
	iconWeight?: number;
	iconGrade?: number;
	solidContrast?: Record<string, string>;
	cardOutline?: string;
}

export interface ThemeEngineOptions {
	initialThemeId?: string;
	initialColorScheme?: ColorScheme;
	/**
	 * Map of themes available to the engine.
	 * Can include static themes hardcoded or dynamic themes injected.
	 */
	themes: Record<string, ThemeConfig>;
	/**
	 * Callback providing persistence logic (e.g. wrapper around localStorage)
	 */
	persistence?: ThemePersistenceAdapter;
}

export interface ThemePersistenceAdapter {
	getItem: (key: string) => string | null;
	setItem: (key: string, value: string) => void;
}

export interface ThemeState {
	themeId: string;
	colorScheme: ColorScheme;
	effectiveScheme: EffectiveTheme; // Calculated
}

export type ThemeListener = (state: ThemeState) => void;
