// top bar
import {
    AppBar, Box, IconButton, Tab, Tabs, Tooltip, Typography
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

// tab names
const TABS = ['Add cost', 'Monthly report', 'By category', 'By month', 'Settings'];

export default function Header(props) {
    const isDark = props.mode === 'dark';
    const modeText = isDark ? 'Light mode' : 'Dark mode';

    // 3 columns so the menu stays centered
    return (
        <AppBar
            position="sticky"
            color="inherit"
            elevation={0}
            sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}
        >
            {/* small screens: menu goes to a second row */}
            <Box
                sx={{
                    display: 'grid',
                    alignItems: 'center',
                    px: 3,
                    // layout by screen size
                    gridTemplateColumns: { xs: '1fr auto', lg: '1fr auto 1fr' },
                    gridTemplateAreas: {
                        xs: '"brand actions" "menu menu"',
                        lg: '"brand menu actions"'
                    }
                }}
            >
                {/* logo */}
                <Box sx={{ gridArea: 'brand', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <img src="./logo.svg" alt="" width="34" height="34" />
                    <Typography component="h1" variant="h6" sx={{ fontWeight: 700 }}>
                        Cost Manager
                    </Typography>
                </Box>

                {/* tabs */}
                <Tabs
                    value={props.tab}
                    onChange={(event, selectedTab) => props.onTabChange(selectedTab)}
                    variant="scrollable"
                    // same height as the bar
                    sx={{ gridArea: 'menu', minWidth: 0, '& .MuiTab-root': { minHeight: 64 } }}
                >
                    {TABS.map((label) => <Tab key={label} label={label} />)}
                </Tabs>

                {/* dark mode button */}
                <Box sx={{ gridArea: 'actions', justifySelf: 'end', py: 1 }}>
                    <Tooltip title={modeText}>
                        <IconButton
                            color="inherit"
                            // for screen readers
                            aria-label={modeText}
                            onClick={props.onModeToggle}
                        >
                            {/* sun or moon */}
                            {isDark ? <LightModeIcon /> : <DarkModeIcon />}
                        </IconButton>
                    </Tooltip>
                </Box>
                {/* end of the bar */}
            </Box>
        </AppBar>
    );
}
