// add cost screen
import { useState } from 'react';
import { Box, Typography } from '@mui/material';
// our files
import { filterByMonth } from '../lib/db.js';
import { CATEGORY_NAMES, formatSum } from '../constants.js';
import CostActions from './CostActions.jsx';
import CostForm from './CostForm.jsx';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// how many items to show in the list
const LATEST_COUNT = 5;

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

    // form + this month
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

                {/* newest first */}
                <Typography sx={{ fontWeight: 500 }}>Latest items</Typography>
                {latest.length === 0 && (
                    <Typography color="text.secondary" sx={{ py: 2 }}>
                        No costs in this period
                    </Typography>
                )}
                {/* list of last items */}
                {latest.map((cost) => (
                    <Box
                        key={cost.id}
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
                        <CostActions
                            db={db}
                            cost={cost}
                            onDataChange={props.onDataChange}
                        />
                    </Box>
                ))}
                {/* end of the list */}
            </Screen>
        </Box>
    );
}
