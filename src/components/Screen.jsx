// card with a title, used by all screens
import { Paper, Typography } from '@mui/material';

export default function Screen(props) {
    return (
        // minWidth 0 = long text can't stretch the card
        <Paper variant="outlined" sx={{ minWidth: 0, p: { xs: 2.5, sm: 4 } }}>
            <Typography component="h2" variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                {props.title}
            </Typography>
            {/* each screen sends its own content */}
            {props.children}
        </Paper>
    );
}
