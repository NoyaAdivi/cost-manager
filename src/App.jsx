// main component
import { useEffect, useMemo, useState } from 'react';
import { Box, Container, CssBaseline, ThemeProvider } from '@mui/material';
import { openCostsDB, getRates, loadRates } from './lib/db.js';
import { getPreferences, savePreferences } from './lib/preferences.js';
import { createAppTheme } from './theme.js';
import Header from './components/Header.jsx';
// screens
import AddCost from './components/AddCost.jsx';
import Report from './components/Report.jsx';
import PieChartView from './components/PieChartView.jsx';
import BarChartView from './components/BarChartView.jsx';
import Settings from './components/Settings.jsx';

export default function App() {
    // same db for all screens
    const db = useMemo(() => openCostsDB('costsdb', 1), []);

    // current tab and user preferences
    const [tab, setTab] = useState(0);
    const [preferences, setPreferences] = useState(getPreferences);
    const theme = useMemo(() => createAppTheme(preferences.mode), [preferences.mode]);

    // all the cost items
    const [costs, setCosts] = useState(() => db.getAllCosts());

    // exchange rates
    const [rates, setRates] = useState(getRates);
    const [ratesStatus, setRatesStatus] = useState('loading');

    // year and month, shared by the report and the charts
    const [period, setPeriod] = useState(() => {
        const today = new Date();
        return { year: today.getFullYear(), month: today.getMonth() + 1 };
    });

    // update + save to localStorage
    function updatePreferences(changes) {
        const updated = { ...preferences, ...changes };
        setPreferences(updated);
        savePreferences(updated);
    }

    // dark / light
    function toggleMode() {
        updatePreferences({ mode: preferences.mode === 'dark' ? 'light' : 'dark' });
    }

    // only the currency is saved for next time
    function changePeriod(selected) {
        setPeriod({ year: selected.year, month: selected.month });
        updatePreferences({ currency: selected.currency });
    }

    // get rates from the server
    async function refreshRates() {
        setRatesStatus('loading');
        try {
            setRates(await loadRates());
            setRatesStatus('live');
        } catch {
            // keep using the last saved rates
            setRatesStatus('offline');
        }
    }

    // rates that were loaded in the settings screen
    function updateRates(loadedRates) {
        setRates(loadedRates);
        setRatesStatus('live');
    }

    // read the items again after a change
    function refreshCosts() {
        setCosts(db.getAllCosts());
    }

    // runs once on load
    useEffect(() => {
        refreshRates();
        // another tab changed the items
        window.addEventListener('storage', refreshCosts);
        return () => window.removeEventListener('storage', refreshCosts);
    }, []);

    // props for all screens
    const shared = {
        db: db,
        costs: costs,
        rates: rates,
        period: { ...period, currency: preferences.currency },
        onPeriodChange: changePeriod,
        // after add / edit / delete
        onDataChange: refreshCosts
    };

    // same order as the tabs in Header
    const screens = [
        <AddCost {...shared} />,
        <Report {...shared} />,
        <PieChartView {...shared} />,
        <BarChartView {...shared} />,
        // settings also shows if the rates were loaded
        <Settings {...shared} ratesStatus={ratesStatus} onRatesChange={updateRates} />
    ];

    return (
        <ThemeProvider theme={theme}>
            {/* MUI base styles */}
            <CssBaseline />
            <Header
                tab={tab}
                onTabChange={setTab}
                mode={preferences.mode}
                onModeToggle={toggleMode}
            />
            {/* key restarts the fade animation */}
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box key={tab} className="fade-in">{screens[tab]}</Box>
            </Container>
        </ThemeProvider>
    );
}
