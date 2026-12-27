// settings screen
import { useState } from 'react';
import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';
// our files
import {
    CURRENCIES, DEFAULT_RATES_URL, getRatesUrl, loadRates, setRatesUrl
} from '../lib/db.js';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// example for the user
const RATES_EXAMPLE = '{"USD":1, "GBP":0.6, "EURO":0.7, "ILS":3.4}';

// rates status
const STATUS_TEXTS = {
    loading: 'Loading rates...',
    live: 'Rates are up to date',
    offline: 'Offline, using the last saved rates'
};

export default function Settings(props) {
    const { rates } = props;

    // empty field = default url
    const savedUrl = getRatesUrl();
    const [url, setUrl] = useState(savedUrl === DEFAULT_RATES_URL ? '' : savedUrl);
    const [message, setMessage] = useState(null);

    // save only if the url really works
    async function save() {
        try {
            const loadedRates = await loadRates(url.trim() || DEFAULT_RATES_URL);
            // another button was clicked meanwhile
            if (!loadedRates) {
                return;
            }
            setRatesUrl(url);
            // show the new rates in all the screens
            props.onRatesChange(loadedRates);
            setMessage({ severity: 'success', text: 'The new rates were saved' });
        } catch {
            setMessage({ severity: 'error', text: 'Could not load valid rates from this URL' });
        }
    }

    // back to our rates.json
    async function reset() {
        try {
            const loadedRates = await loadRates(DEFAULT_RATES_URL);
            // same as in save
            if (!loadedRates) {
                return;
            }
            // clear the field
            setUrl('');
            setRatesUrl('');
            props.onRatesChange(loadedRates);
            setMessage({ severity: 'info', text: 'Back to the default rates' });
        } catch {
            // keep the old url
            setMessage({ severity: 'error', text: 'Could not load the default rates' });
        }
    }

    return (
        <Screen title="Settings">
            {/* current rates */}
            <Typography sx={{ fontWeight: 500 }}>Current rates (equal to 1 USD)</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {STATUS_TEXTS[props.ratesStatus]}
            </Typography>
            {/* one card per currency */}
            <StatCards
                columns="repeat(4, 1fr)"
                stats={CURRENCIES.map((name) => ({ label: name, text: rates[name] }))}
            />

            {/* how the JSON should look */}
            <Typography variant="body2" color="text.secondary">
                Leave empty to use the default rates. Expected structure:
            </Typography>
            <Box component="code" sx={{ display: 'inline-block', mt: 0.5, mb: 2 }}>
                {RATES_EXAMPLE}
            </Box>

            {/* url field */}
            <Stack spacing={2}>
                <TextField
                    label="Exchange rates URL"
                    placeholder="https://example.com/rates.json"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                />
                {/* success / error */}
                {message && <Alert severity={message.severity}>{message.text}</Alert>}
                {/* buttons */}
                <Stack direction="row" spacing={2}>
                    <Button variant="contained" onClick={save}>Save</Button>
                    {/* back to our rates.json */}
                    <Button variant="outlined" onClick={reset}>Use default</Button>
                </Stack>
            </Stack>
        </Screen>
    );
}
