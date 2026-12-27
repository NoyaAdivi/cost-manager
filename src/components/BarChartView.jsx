// bar chart, total per month
import { Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { BarChart } from '@mui/x-charts/BarChart';
import { MONTHS, formatSum, shortSum } from '../constants.js';
import PeriodPicker from './PeriodPicker.jsx';
import Screen from './Screen.jsx';
import StatCards from './StatCards.jsx';

// Jan, Feb, ...
const SHORT_MONTHS = MONTHS.map((name) => name.slice(0, 3));

export default function BarChartView(props) {
    const { period } = props;
    const theme = useTheme();

    // array of 12 sums
    const totals = props.db.getYearTotals(period.currency, period.year, props.rates);
    const yearTotal = totals.reduce((sum, total) => sum + total, 0);
    const highest = Math.max(...totals);

    // average only over months with costs
    const activeMonths = totals.filter((total) => total > 0).length;
    const average = activeMonths === 0 ? 0 : yearTotal / activeMonths;

    // empty year
    const topMonth = highest === 0 ? '-' : MONTHS[totals.indexOf(highest)];

    return (
        <Screen title="Costs by month">
            <PeriodPicker
                period={period}
                onChange={props.onPeriodChange}
                // year only
                isWholeYear
            />
            {/* totals of the year */}
            <StatCards
                stats={[
                    { label: 'Total', text: formatSum(yearTotal, period.currency) },
                    { label: 'Average per active month', text: formatSum(average, period.currency) },
                    { label: 'Highest month', text: topMonth }
                ]}
            />

            {/* message if there are no costs */}
            {yearTotal === 0 ? (
                <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                    No costs in this period
                </Typography>
            ) : (
                // one bar per month
                <BarChart
                    height={340}
                    borderRadius={4}
                    margin={{ left: 80 }}
                    // no need for a legend
                    slotProps={{ legend: { hidden: true } }}
                    xAxis={[{ scaleType: 'band', data: SHORT_MONTHS }]}
                    // short numbers, so big sums fit
                    yAxis={[{ valueFormatter: shortSum }]}
                    series={[{
                        data: totals,
                        label: `Total (${period.currency})`,
                        // lighter bars in dark mode
                        color: theme.palette.mode === 'dark' ? '#7f9fb5' : '#4f7896',
                        // shown when the mouse is on a bar
                        valueFormatter: (sum) => formatSum(sum, period.currency)
                    }]}
                />
            )}
        </Screen>
    );
}
