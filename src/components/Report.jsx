// monthly report
import {
    Box, Table, TableBody, TableCell, TableHead, TableRow, Typography
} from '@mui/material';
import { convert, filterByMonth } from '../lib/db.js';
import { CATEGORY_NAMES, formatSum } from '../constants.js';
// shared with the other screens
import CostActions from './CostActions.jsx';
import PeriodPicker from './PeriodPicker.jsx';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// these columns are hidden on a phone, so the buttons fit
const DESKTOP_ONLY = { display: { xs: 'none', sm: 'table-cell' } };

// on a phone they are under the description
const PHONE_ONLY = { display: { xs: 'block', sm: 'none' } };

// one cost in the table
function CostRow(props) {
    const { cost, currency } = props;
    const converted = convert(cost.sum, cost.currency, currency, props.rates);

    return (
        <TableRow hover>
            <TableCell>{cost.date.day}</TableCell>
            {/* maybe a category we don't have */}
            <TableCell sx={DESKTOP_ONLY}>
                {CATEGORY_NAMES[cost.category] || cost.category}
            </TableCell>
            {/* long words go down a line */}
            <TableCell sx={{ overflowWrap: 'anywhere' }}>
                {cost.description || '-'}
                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={PHONE_ONLY}
                >
                    {/* Food, 200.00 USD */}
                    {CATEGORY_NAMES[cost.category] || cost.category}
                    {', '}
                    {formatSum(cost.sum, cost.currency)}
                </Typography>
            </TableCell>
            {/* original currency */}
            <TableCell align="right" sx={DESKTOP_ONLY}>
                {formatSum(cost.sum, cost.currency)}
            </TableCell>
            <TableCell align="right">
                {formatSum(converted, currency)}
            </TableCell>
            {/* edit / delete buttons */}
            <TableCell align="right">
                <CostActions
                    db={props.db}
                    cost={cost}
                    // the table updates after a change
                    onDataChange={props.onDataChange}
                />
            </TableCell>
        </TableRow>
    );
}

// all the costs of one month
export default function Report(props) {
    const { db, rates, period } = props;

    // we need only the total from here
    const report = db.getReport(period.currency, period.year, period.month, rates);

    // items with ids, for edit / delete
    const costs = filterByMonth(props.costs, report.year, report.month);

    // one row for each cost of the month
    const rows = costs.map((cost) => (
        <CostRow
            key={cost.id}
            db={db}
            cost={cost}
            rates={rates}
            // the user can pick another one
            currency={period.currency}
            onDataChange={props.onDataChange}
        />
    ));

    return (
        <Screen title="Monthly report">
            <PeriodPicker period={period} onChange={props.onPeriodChange} />
            {/* sum and number of items */}
            <StatCards
                columns="repeat(2, 1fr)"
                stats={[
                    // rounded in getReport
                    {
                        label: 'Total',
                        text: formatSum(report.total.sum, report.total.currency)
                    },
                    { label: 'Items', text: costs.length }
                ]}
            />

            {/* message if there are no costs */}
            {costs.length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                    No costs in this period
                </Typography>
            ) : (
                <Box sx={{ overflowX: 'auto' }}>
                    {/* less space between the columns on a phone */}
                    <Table sx={{ '& .MuiTableCell-root': { px: { xs: 0.75, sm: 2 } } }}>
                        <TableHead>
                            <TableRow>
                                <TableCell>Day</TableCell>
                                <TableCell sx={DESKTOP_ONLY}>Category</TableCell>
                                <TableCell>Description</TableCell>
                                {/* original and converted sum */}
                                <TableCell align="right" sx={DESKTOP_ONLY}>Original sum</TableCell>
                                <TableCell align="right">
                                    In {period.currency}
                                </TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        {/* day, category, sums */}
                        <TableBody>{rows}</TableBody>
                    </Table>
                </Box>
            )}
        </Screen>
    );
}
