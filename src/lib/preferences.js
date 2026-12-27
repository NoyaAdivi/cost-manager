// saves dark mode and currency in localStorage
import { CURRENCIES } from './db.js';

const PREFERENCES_KEY = 'costManager.preferences';

// defaults
const DEFAULT_PREFERENCES = { mode: 'light', currency: 'USD' };

// saved values override the defaults
export function getPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY));
        const { mode, currency } = { ...DEFAULT_PREFERENCES, ...saved };
        // unknown values go back to the default
        return {
            mode: mode === 'dark' ? 'dark' : 'light',
            currency: CURRENCIES.includes(currency) ? currency : DEFAULT_PREFERENCES.currency
        };
    } catch {
        // bad JSON, use defaults
        return DEFAULT_PREFERENCES;
    }
}

export function savePreferences(preferences) {
    try {
        localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    } catch {
        // localStorage is full, not critical
    }
}
