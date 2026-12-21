// card with a title, used by all screens
import { Paper, Typography } from '@mui/material';

export default function Screen(props) {
    return (
        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Typography component="h2" variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                {props.title}
            </Typography>
            {props.children}
        </Paper>
    );
}
