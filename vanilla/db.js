/*
 * db.js - vanilla version, adds db to the global object
 * keeps the cost items in localStorage
 */
(function () {
    'use strict';

    // supported currencies
    const CURRENCIES = ['USD', 'ILS', 'GBP', 'EURO'];

    // default rates until we get them from the server
    const DEFAULT_RATES = { USD: 1, GBP: 0.6, EURO: 0.7, ILS: 3.4 };

    // our rates.json, full url so it works from any page
    const DEFAULT_RATES_URL =
        'https://raw.githubusercontent.com/NoyaAdivi/cost-manager/main/public/rates.json';

    // localStorage keys
    const RATES_KEY = 'costManager.rates';
    const RATES_URL_KEY = 'costManager.ratesUrl';

    // number of the last rates request
    let lastRequest = 0;

    // read JSON from localStorage
    function readJson(key, fallback) {
        try {
            const text = localStorage.getItem(key);
            // null = key doesn't exist
            return text === null ? fallback : JSON.parse(text);
        } catch {
            return fallback;
        }
    }

    // write JSON to localStorage
    function writeJson(key, content) {
        localStorage.setItem(key, JSON.stringify(content));
    }

    // round to 2 digits
    function roundSum(sum) {
        return Math.round(sum * 100) / 100;
    }

    // make sure the rates are valid
    function isValidRates(rates) {
        if (!rates || typeof rates !== 'object') {
            return false;
        }
        // all 4 currencies must be there
        return CURRENCIES.every(
            (currency) => Number.isFinite(rates[currency]) && rates[currency] > 0
        );
    }

    // last saved rates or the default
    function getRates() {
        const rates = readJson(RATES_KEY, null);
        return isValidRates(rates) ? rates : DEFAULT_RATES;
    }

    // save rates
    function setRates(rates) {
        if (!isValidRates(rates)) {
            throw new Error('Invalid exchange rates object');
        }
        writeJson(RATES_KEY, rates);
    }

    // url from the settings screen
    function getRatesUrl() {
        return readJson(RATES_URL_KEY, '') || DEFAULT_RATES_URL;
    }

    // empty url = use default
    function setRatesUrl(url) {
        writeJson(RATES_URL_KEY, (url || '').trim());
    }

    // get the rates from a url
    async function fetchRates(url) {
        const response = await fetch(url, { cache: 'no-store' });
        // fetch doesn't throw on 404
        if (!response.ok) {
            throw new Error(`Could not load rates (HTTP ${response.status})`);
        }
        return response.json();
    }

    // load and save the rates, null if a newer request was sent
    async function loadRates(url) {
        lastRequest += 1;
        const request = lastRequest;
        try {
            const rates = await fetchRates(url || getRatesUrl());
            // a slow old answer can't replace a newer one
            if (request !== lastRequest) {
                return null;
            }
            // setRates throws if the format is wrong
            setRates(rates);
            return rates;
        } catch (error) {
            // nobody waits for an old request
            if (request !== lastRequest) {
                return null;
            }
            throw error;
        }
    }

    // convert through USD
    function convert(sum, fromCurrency, toCurrency, rates) {
        const table = rates || getRates();
        const sumInUsd = sum / table[fromCurrency];
        return sumInUsd * table[toCurrency];
    }

    // check the item before saving
    function validateCost(cost) {
        if (!cost || typeof cost !== 'object') {
            throw new Error('A cost item must be an object');
        }
        // sum can be a string, but not true / false
        const isSumType = ['number', 'string'].includes(typeof cost.sum);
        const sum = Number(cost.sum);
        if (!isSumType || !Number.isFinite(sum) || sum <= 0) {
            throw new Error('The sum must be a positive number');
        }
        // USD, ILS, GBP or EURO only
        if (!CURRENCIES.includes(cost.currency)) {
            throw new Error(`Unsupported currency: ${cost.currency}`);
        }
        // category is required
        if (!cost.category || typeof cost.category !== 'string') {
            throw new Error('A category is required');
        }
    }

    // check an item we read from localStorage
    function isValidCost(cost) {
        try {
            validateCost(cost);
            return Boolean(cost.date);
        } catch {
            // not a valid item
            return false;
        }
    }

    // check the currency, year and month of a report
    function validateReport(currency, year, month) {
        if (!CURRENCIES.includes(currency)) {
            throw new Error(`Unsupported currency: ${currency}`);
        }
        if (!Number.isInteger(year)) {
            throw new Error('The year must be a whole number');
        }
        // months are 1-12
        if (!Number.isInteger(month) || month < 1 || month > 12) {
            throw new Error('The month must be between 1 and 12');
        }
    }

    // only the 4 properties from the spec
    function describeCost(cost) {
        return {
            sum: Number(cost.sum),
            currency: cost.currency,
            category: cost.category,
            // description can be empty
            description: String(cost.description || '')
        };
    }

    // getMonth starts from 0
    function describeDate(date) {
        return {
            year: date.getFullYear(),
            month: date.getMonth() + 1,
            day: date.getDate()
        };
    }

    // items of one month
    function filterByMonth(costs, year, month) {
        return costs.filter(
            (cost) => cost.date.year === year && cost.date.month === month
        );
    }

    /*
     * one database of costs
     * a class, so the methods are on the prototype
     */
    class CostsDB {
        constructor(databaseName, databaseVersion) {
            this.name = databaseName;
            this.version = databaseVersion;
            // key by name and version
            this.storageKey = `costsdb.${databaseName}.v${databaseVersion}`;
        }

        // all items
        getAllCosts() {
            const costs = readJson(this.storageKey, []);
            if (!Array.isArray(costs)) {
                return [];
            }
            // skip broken items, old items had no id
            return costs
                .filter(isValidCost)
                .map((cost, index) => ({ id: index + 1, ...cost, ...describeCost(cost) }));
        }

        // items of one month
        getMonthCosts(year, month) {
            return filterByMonth(this.getAllCosts(), year, month);
        }

        // add item with today's date
        addCost(cost) {
            validateCost(cost);
            const newCost = describeCost(cost);
            const costs = this.getAllCosts();
            // next id
            const id = Math.max(0, ...costs.map((saved) => saved.id)) + 1;
            const savedCost = { id: id, ...newCost, date: describeDate(new Date()) };
            writeJson(this.storageKey, [...costs, savedCost]);
            return newCost;
        }

        // update item, id and date don't change
        updateCost(id, cost) {
            validateCost(cost);
            const costs = this.getAllCosts();
            if (!costs.some((saved) => saved.id === id)) {
                throw new Error('The cost item was not found');
            }
            // replace only this item
            const updatedCosts = costs.map(
                (saved) => (saved.id === id ? { ...saved, ...describeCost(cost) } : saved)
            );
            writeJson(this.storageKey, updatedCosts);
        }

        // delete item
        deleteCost(id) {
            const costs = this.getAllCosts().filter((saved) => saved.id !== id);
            writeJson(this.storageKey, costs);
        }

        // monthly report, default is the current month
        getReport(currency = 'USD', year, month, rates = getRates()) {
            const today = describeDate(new Date());
            const reportYear = Number(year ?? today.year);
            const reportMonth = Number(month ?? today.month);
            validateReport(currency, reportYear, reportMonth);
            const monthCosts = this.getMonthCosts(reportYear, reportMonth);
            // convert each item and sum
            const total = monthCosts.reduce(
                (sum, cost) => sum + convert(cost.sum, cost.currency, currency, rates),
                0
            );
            // items stay in their original currency
            return {
                year: reportYear,
                month: reportMonth,
                costs: monthCosts.map(
                    (cost) => ({ ...describeCost(cost), date: { day: cost.date.day } })
                ),
                // round only at the end
                total: { currency: currency, sum: roundSum(total) }
            };
        }

        // for the pie chart
        getCategoryTotals(currency, year, month, rates) {
            // no built-in keys, so any category name works
            const totals = Object.create(null);
            this.getMonthCosts(year, month).forEach((cost) => {
                const sum = convert(cost.sum, cost.currency, currency, rates);
                // first item of this category
                totals[cost.category] = (totals[cost.category] || 0) + sum;
            });
            return totals;
        }

        // for the bar chart
        getYearTotals(currency, year, rates) {
            const totals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            this.getAllCosts()
                .filter((cost) => cost.date.year === year)
                // index 0 = January
                .forEach((cost) => {
                    const sum = convert(cost.sum, cost.currency, currency, rates);
                    totals[cost.date.month - 1] += sum;
                });
            // not rounded, so the total of the year is exact
            return totals;
        }
    }

    // open the db
    function openCostsDB(databaseName, databaseVersion) {
        return new CostsDB(databaseName, databaseVersion);
    }

    // get the rates when the file loads
    async function refreshRates() {
        try {
            await loadRates();
        } catch {
            // no internet, use the last saved rates
        }
    }

    // add db to window
    window.db = {
        openCostsDB: openCostsDB,
        loadRates: loadRates,
        getRates: getRates,
        setRates: setRates,
        // rates helpers
        getRatesUrl: getRatesUrl,
        setRatesUrl: setRatesUrl,
        convert: convert
    };

    refreshRates();
}());
