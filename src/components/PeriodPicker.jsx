// year / month / currency selects
import { Stack } from '@mui/material';
import { CURRENCIES } from '../lib/db.js';
import { MONTHS, yearOptions } from '../constants.js';
import SelectField from './SelectField.jsx';

// value and label are the same
function plainOptions(values) {
    return values.map((value) => ({ value: value, label: value }));
}

export default function PeriodPicker(props) {
    const { period } = props;

    // send the new period to App
    function change(field) {
        return (selected) => props.onChange({ ...period, [field]: selected });
    }

    // row on desktop, column on mobile
    return (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
            <SelectField
                label="Year"
                value={period.year}
                // last 10 years
                options={plainOptions(yearOptions())}
                onChange={change('year')}
            />

            {/* bar chart doesn't need a month */}
            {!props.isWholeYear && (
                <SelectField
                    label="Month"
                    value={period.month}
                    // months are 1-12
                    options={MONTHS.map(
                        (name, index) => ({ value: index + 1, label: name })
                    )}
                    onChange={change('month')}
                />
            )}

            {/* report currency */}
            <SelectField
                label="Currency"
                value={period.currency}
                // USD, ILS, GBP or EURO
                options={plainOptions(CURRENCIES)}
                onChange={change('currency')}
            />
        </Stack>
    );
}
