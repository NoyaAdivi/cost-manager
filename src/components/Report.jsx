// monthly report
import {
    Box, Table, TableBody, TableCell, TableHead, TableRow, Typography
} from '@mui/material';
// our files
import { convert, filterByMonth } from '../lib/db.js';
import { CATEGORY_NAMES, formatSum } from '../constants.js';
import CostActions from './CostActions.jsx';
import PeriodPicker from './PeriodPicker.jsx';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// these columns are hidden on a phone, so the buttons fit
const DESKTOP_ONLY = { display: { xs: 'none', sm: 'table-cell' } };

// on a phone they are under the description
const PHONE_ONLY = { display: { xs: 'block', sm: 'none' } };

// one row for each cost of the month
export default function Report(props) {
    const { db, rates, period } = props;

    // we need only the total from here
    const report = db.getReport(period.currency, period.year, period.month, rates);

    // items with ids, for edit / delete
    const costs = filterByMonth(props.costs, report.year, report.month);

    // sum of one item in the report currency
    function convertCost(cost) {
        return convert(cost.sum, cost.currency, period.currency, rates);
    }

    return (
        <Screen title="Monthly report">
            <PeriodPicker period={period} onChange={props.onPeriodChange} />
            {/* totals */}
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
                        {/* table header */}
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
                                {/* edit / delete */}
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        {/* rows */}
                        <TableBody>
                            {costs.map((cost) => (
                                <TableRow key={cost.id} hover>
                                    <TableCell>{cost.date.day}</TableCell>
                                    {/* maybe a category we don't have */}
                                    <TableCell sx={DESKTOP_ONLY}>
                                        {CATEGORY_NAMES[cost.category] || cost.category}
                                    </TableCell>
                                    {/* long words go down a line */}
                                    <TableCell sx={{ overflowWrap: 'anywhere' }}>
                                        {cost.description || '-'}
                                        {/* category and original sum */}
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
                                        {formatSum(convertCost(cost), period.currency)}
                                    </TableCell>
                                    {/* edit / delete buttons */}
                                    <TableCell align="right">
                                        <CostActions
                                            db={db}
                                            cost={cost}
                                            // refresh the table
                                            onDataChange={props.onDataChange}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {/* end of the table */}
                </Box>
            )}
        </Screen>
    );
}
