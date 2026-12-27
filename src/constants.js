// constants and helpers

// chart colors
export const CATEGORY_COLORS = {
    FOOD: '#4f7896', CAR: '#b5864a', HOUSING: '#5f8f7b', HEALTH: '#a65f57',
    EDUCATION: '#77709c', SHOPPING: '#a3a04f', LEISURE: '#4a9aa8', OTHER: '#8a9099'
};

// FOOD, CAR, ...
export const CATEGORIES = Object.keys(CATEGORY_COLORS);

// display names
export const CATEGORY_NAMES = {
    FOOD: 'Food', CAR: 'Car', HOUSING: 'Housing', HEALTH: 'Health',
    EDUCATION: 'Education', SHOPPING: 'Shopping', LEISURE: 'Leisure', OTHER: 'Other'
};

// the name, or the category itself if it's not in our list
export function categoryName(category) {
    return CATEGORY_NAMES[category] || category;
}

// month names
export const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// this year and 9 years back
export function yearOptions() {
    const current = new Date().getFullYear();
    return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((yearsBack) => current - yearsBack);
}

// 1234.5 -> 1,234.50 USD
export function formatSum(sum, currency) {
    const text = sum.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return `${text} ${currency}`;
}

// 1500000 -> 1.5M
export function shortSum(sum) {
    return sum.toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 3 });
}
