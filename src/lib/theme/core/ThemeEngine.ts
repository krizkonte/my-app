import type {
	ThemeConfig,
	ThemeEngineOptions,
	ThemeState,
	ThemeListener,
	ColorScheme,
	EffectiveTheme
} from './types';

export class ThemeEngine {
	private state: ThemeState;
	private themes: Record<string, ThemeConfig>;
	private listeners: Set<ThemeListener> = new Set();
	private persistence: ThemeEngineOptions['persistence'];
	private messageChannel: BroadcastChannel | null = null;

	constructor(options: ThemeEngineOptions) {
		this.themes = options.themes;
		this.persistence = options.persistence;

		// Initialize State
		this.state = {
			themeId: options.initialThemeId || 'base',
			colorScheme: options.initialColorScheme || 'system',
			effectiveScheme: 'light' // Placeholder, will compute immediately
		};

		// Compute initial effective scheme
		this.updateEffectiveScheme();

		// Setup System Preference Listener
		if (typeof window !== 'undefined') {
			const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			mediaQuery.addEventListener('change', () => {
				if (this.state.colorScheme === 'system') {
					this.updateEffectiveScheme();
					this.notify();
				}
			});

			// Optional: BroadcastChannel for multi-tab sync (bonus feature)
			try {
				this.messageChannel = new BroadcastChannel('skit-theme-sync');
				this.messageChannel.onmessage = (event) => {
					if (event.data && event.data.type === 'SYNC_STATE') {
						this.syncFromExternal(event.data.payload);
					}
				};
			} catch (e) {
				// BroadcastChannel not supported
			}

			// Restore custom tokens if available
			this.loadCustomTheme();
		}
	}

	// --- Getters ---

	public getState(): ThemeState {
		return { ...this.state };
	}

	public getThemeConfig(id: string = this.state.themeId): ThemeConfig | undefined {
		return this.themes[id];
	}

	// --- Actions ---

	public setTheme(id: string) {
		if (!this.themes[id]) {
			console.warn(`ThemeEngine: Theme "${id}" not found.`);
			return;
		}

		if (this.state.themeId === id) return;

		this.state.themeId = id;
		this.persist('theme-id', id);
		this.notify();
	}

	public setColorScheme(scheme: ColorScheme) {
		if (this.state.colorScheme === scheme) return;

		this.state.colorScheme = scheme;
		this.updateEffectiveScheme();
		this.persist('theme-scheme', scheme);
		this.notify();
	}

	public toggleColorScheme() {
		const order: ColorScheme[] = ['system', 'light', 'dark'];
		const nextIndex = (order.indexOf(this.state.colorScheme) + 1) % order.length;
		this.setColorScheme(order[nextIndex]);
	}

	// --- Internal Logic ---

	private updateEffectiveScheme() {
		if (this.state.colorScheme === 'system') {
			if (typeof window !== 'undefined' && window.matchMedia) {
				const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
				this.state.effectiveScheme = isDark ? 'dark' : 'light';
			} else {
				this.state.effectiveScheme = 'light'; // Default SSR
			}
		} else {
			this.state.effectiveScheme = this.state.colorScheme as EffectiveTheme;
		}
	}

	private persist(key: string, value: string) {
		if (this.persistence) {
			this.persistence.setItem(key, value);
		}
		this.broadcastChange();
	}

	private broadcastChange() {
		if (this.messageChannel) {
			this.messageChannel.postMessage({
				type: 'SYNC_STATE',
				payload: this.state
			});
		}
	}

	private syncFromExternal(newState: ThemeState) {
		// Only update if something changed to avoid loops
		if (
			newState.themeId !== this.state.themeId ||
			newState.colorScheme !== this.state.colorScheme
		) {
			this.state = newState;
			this.notify();
		}
	}

	// --- Pub/Sub ---

	public subscribe(listener: ThemeListener): () => void {
		this.listeners.add(listener);
		// Immediate callback
		listener(this.state);

		return () => {
			this.listeners.delete(listener);
		};
	}

	private notify() {
		this.listeners.forEach((listener) => listener(this.state));
	}

	/**
	 * Allows registering new themes at runtime (Dynamic Theming)
	 */
	public registerTheme(config: ThemeConfig) {
		this.themes[config.id] = config;

		// Persist custom theme tokens
		if (config.id === 'custom' && config.tokens) {
			this.persist('theme-custom-tokens', JSON.stringify(config.tokens));
		}

		// If we are updating the active theme, notify listeners to re-apply
		if (this.state.themeId === config.id) {
			this.notify();
		}
	}

	private loadCustomTheme() {
		if (this.persistence) {
			const stored = this.persistence.getItem('theme-custom-tokens');
			if (stored) {
				try {
					const tokens = JSON.parse(stored);
					this.registerTheme({
						id: 'custom',
						name: 'Customizable',
						type: 'dynamic',
						fonts: [],
						tokens
					});
				} catch (e) {
					console.error('Failed to parse custom theme tokens', e);
				}
			}
		}
	}
}
