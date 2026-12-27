// small cards for totals
import { Box, Typography } from '@mui/material';

// props.columns is optional, 3 columns by default
export default function StatCards(props) {
    return (
        <Box
            sx={{
                // equal width columns
                display: 'grid',
                gap: 2,
                mb: 3,
                gridTemplateColumns: { xs: '1fr', sm: props.columns || 'repeat(3, 1fr)' }
            }}
        >
            {/* stat = { label, text } */}
            {props.stats.map((stat) => (
                <Box
                    key={stat.label}
                    sx={{ p: 2, borderRadius: 1, bgcolor: 'background.default' }}
                >
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                    {/* big sums go down a line */}
                    <Typography variant="h6" sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>
                        {stat.text}
                    </Typography>
                </Box>
            ))}
            {/* end of the cards */}
        </Box>
    );
}
