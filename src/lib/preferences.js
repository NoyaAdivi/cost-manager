// saves dark mode and currency in localStorage
const PREFERENCES_KEY = 'costManager.preferences';

// defaults
const DEFAULT_PREFERENCES = { mode: 'light', currency: 'USD' };

// saved values override the defaults
export function getPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY));
        return { ...DEFAULT_PREFERENCES, ...saved };
    } catch {
        // bad JSON, use defaults
        return DEFAULT_PREFERENCES;
    }
}

// save
export function savePreferences(preferences) {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}
