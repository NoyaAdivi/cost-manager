// form for add and edit
import { useState } from 'react';
import { Alert, Button, Stack, TextField } from '@mui/material';
import { CURRENCIES } from '../lib/db.js';
import { CATEGORIES, CATEGORY_NAMES } from '../constants.js';
import SelectField from './SelectField.jsx';

// 1 billion
const MAX_SUM = 1000000000;

export default function CostForm(props) {
    // empty for add, filled for edit
    const [form, setForm] = useState(props.initialCost);
    const [errorText, setErrorText] = useState('');

    // update one field
    function change(field, content) {
        setForm({ ...form, [field]: content });
    }

    // check the sum and send to parent
    function submit(event) {
        event.preventDefault();
        // keep only 2 digits after the point
        const sum = Math.round(Number(form.sum) * 100) / 100;
        // less than 0.01 is shown as 0.00
        if (!Number.isFinite(sum) || sum < 0.01) {
            setErrorText('The sum must be at least 0.01');
            return;
        }
        // probably a typo
        if (sum > MAX_SUM) {
            setErrorText('The sum is too big');
            return;
        }
        // parent does the actual save
        try {
            props.onSave({ ...form, sum: sum, description: form.description.trim() });
        } catch {
            // e.g. localStorage is full
            setErrorText('The cost item could not be saved');
        }
    }

    // noValidate because we show our own error
    return (
        <Stack component="form" spacing={2.5} onSubmit={submit} noValidate>
            {/* sum + currency */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                    label="Sum"
                    type="number"
                    value={form.sum}
                    onChange={(event) => change('sum', event.target.value)}
                    // allow cents
                    inputProps={{ min: 0, step: '0.01' }}
                    fullWidth
                />
                {/* original currency of the item */}
                <SelectField
                    label="Currency"
                    value={form.currency}
                    options={CURRENCIES.map((name) => ({ value: name, label: name }))}
                    onChange={(selected) => change('currency', selected)}
                />
            </Stack>

            {/* save FOOD, show Food */}
            <SelectField
                label="Category"
                value={form.category}
                options={CATEGORIES.map(
                    (name) => ({ value: name, label: CATEGORY_NAMES[name] })
                )}
                // FOOD, not Food
                onChange={(selected) => change('category', selected)}
            />

            {/* optional */}
            <TextField
                label="Description"
                value={form.description}
                onChange={(event) => change('description', event.target.value)}
                multiline
                minRows={2}
            />

            {/* only after a wrong sum */}
            {errorText && <Alert severity="error">{errorText}</Alert>}
            <Button type="submit" variant="contained" size="large">{props.submitText}</Button>
        </Stack>
    );
}
