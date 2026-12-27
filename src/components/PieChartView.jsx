// pie chart by category
import { Box, Typography } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
// our files
import { CATEGORY_COLORS, CATEGORY_NAMES, formatSum } from '../constants.js';
import PeriodPicker from './PeriodPicker.jsx';
import Screen from './Screen.jsx';

export default function PieChartView(props) {
    const { period } = props;

    // { FOOD: 200, CAR: 50 }
    const totals = props.db.getCategoryTotals(
        period.currency, period.year, period.month, props.rates
    );
    const monthTotal = Object.values(totals).reduce((sum, total) => sum + total, 0);

    // data for the pie, biggest first
    const slices = Object.keys(totals)
        .map((category) => ({
            id: category,
            label: CATEGORY_NAMES[category] || category,
            value: totals[category],
            // each category keeps its color
            color: CATEGORY_COLORS[category] || CATEGORY_COLORS.OTHER
        }))
        .sort((first, second) => second.value - first.value);

    return (
        <Screen title="Costs by category">
            <PeriodPicker period={period} onChange={props.onPeriodChange} />
            {/* message if there are no costs */}
            {slices.length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                    No costs in this period
                </Typography>
            ) : (
                // chart + list
                <Box
                    sx={{
                        display: 'grid',
                        gap: 3,
                        alignItems: 'center',
                        // one column on mobile
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }
                    }}
                >
                    {/* pie */}
                    <Box>
                        <PieChart
                            height={320}
                            margin={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            // we have our own list
                            slotProps={{ legend: { hidden: true } }}
                            series={[{
                                data: slices,
                                // tooltip
                                valueFormatter: (slice) => formatSum(slice.value, period.currency)
                            }]}
                        />
                    </Box>

                    {/* sum and percent per category */}
                    <Box>
                        {slices.map((slice) => (
                            <Box
                                key={slice.id}
                                // name on the left, sum on the right
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.5,
                                    py: 1.25,
                                    // line between rows
                                    borderBottom: 1,
                                    borderColor: 'divider'
                                }}
                            >
                                {/* color box */}
                                <Box
                                    sx={{
                                        width: 14, height: 14,
                                        borderRadius: 0.5, bgcolor: slice.color
                                    }}
                                />
                                {/* name, percent, sum */}
                                <Typography sx={{ flexGrow: 1 }}>{slice.label}</Typography>
                                <Typography color="text.secondary">
                                    {`${(slice.value / monthTotal * 100).toFixed(1)}%`}
                                </Typography>
                                {/* already converted */}
                                <Typography sx={{ fontWeight: 500 }}>
                                    {formatSum(slice.value, period.currency)}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                    {/* end of chart + list */}
                </Box>
            )}
        </Screen>
    );
}
