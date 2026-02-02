
export const formatSalary = (salary) => {
    if (!salary) return "Not specified";
    if (typeof salary === 'object') {
        const { min, max, currency } = salary;
        // Map codes to symbols.
        const currencySymbols = {
            'USD': '$',
            'INR': '₹',
            'EUR': '€',
            'GBP': '£'
        };
        const symbol = currencySymbols[currency] || currency || '$';

        if (min && max) return `${symbol} ${min.toLocaleString()} - ${max.toLocaleString()}`;
        if (min) return `${symbol} ${min.toLocaleString()}+`;
        return "Not specified";
    }
    return `$${salary}`; // Legacy fallback
};

export const ensureAbsoluteUrl = (url) => {
    if (!url) return '#';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
};
