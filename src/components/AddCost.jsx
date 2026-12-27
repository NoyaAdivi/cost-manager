// add cost screen
import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { filterByMonth } from '../lib/db.js';
import { CATEGORY_NAMES, formatSum } from '../constants.js';
// also used in other screens
import CostActions from './CostActions.jsx';
import CostForm from './CostForm.jsx';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// how many items to show in the list
const LATEST_COUNT = 5;

// one cost in the latest items
function CostItem(props) {
    const { cost } = props;

    return (
        <Box
            // text on the left, sum and buttons on the right
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                // line between items
                py: 0.75,
                borderBottom: 1,
                borderColor: 'divider'
            }}
        >
            {/* no description, show category */}
            <Typography noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
                {cost.description || CATEGORY_NAMES[cost.category]}
            </Typography>
            <Typography color="text.secondary" noWrap sx={{ flexShrink: 0 }}>
                {formatSum(cost.sum, cost.currency)}
            </Typography>
            {/* edit / delete */}
            <CostActions db={props.db} cost={cost} onDataChange={props.onDataChange} />
        </Box>
    );
}

// form on the left, this month on the right
export default function AddCost(props) {
    const { db, period } = props;

    // keep the last currency for the next item
    const [currency, setCurrency] = useState(period.currency);
    const [addedCount, setAddedCount] = useState(0);

    // no year/month = current month
    const report = db.getReport(period.currency, undefined, undefined, props.rates);
    const latest = filterByMonth(props.costs, report.year, report.month)
        .slice(-LATEST_COUNT)
        .reverse();

    // db.js adds the date
    function add(cost) {
        db.addCost(cost);
        setCurrency(cost.currency);
        setAddedCount(addedCount + 1);
        // refresh and show a message
        props.onDataChange('The cost item was added');
    }

    return (
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' } }}>
            <Screen title="New cost item">
                <CostForm
                    // new key = empty form
                    key={addedCount}
                    initialCost={{ sum: '', currency, category: 'FOOD', description: '' }}
                    submitText="Add cost"
                    onSave={add}
                />
            </Screen>

            {/* this month */}
            <Screen title="This month">
                <StatCards
                    columns="1fr 1fr"
                    stats={[
                        {
                            label: 'Total',
                            // already converted in getReport
                            text: formatSum(report.total.sum, report.total.currency)
                        },
                        { label: 'Items', text: report.costs.length }
                    ]}
                />

                <Typography sx={{ fontWeight: 500 }}>Latest items</Typography>
                {/* nothing yet this month */}
                {latest.length === 0 && (
                    <Typography color="text.secondary" sx={{ py: 2 }}>
                        No costs in this period
                    </Typography>
                )}
                {/* newest first */}
                {latest.map((cost) => (
                    <CostItem key={cost.id} db={db} cost={cost} onDataChange={props.onDataChange} />
                ))}
            </Screen>
        </Box>
    );
}
