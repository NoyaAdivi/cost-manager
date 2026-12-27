// top bar
import {
    AppBar, Box, IconButton, Tab, Tabs, Tooltip, Typography
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

// tab names
const TABS = ['Add cost', 'Monthly report', 'By category', 'By month', 'Settings'];

// switch between light and dark
function ModeButton(props) {
    const modeText = props.isDark ? 'Light mode' : 'Dark mode';

    return (
        <Box sx={{ gridArea: 'actions', justifySelf: 'end', py: 1 }}>
            <Tooltip title={modeText}>
                <IconButton
                    color="inherit"
                    // for screen readers
                    aria-label={modeText}
                    onClick={props.onToggle}
                >
                    {/* sun or moon */}
                    {props.isDark ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
            </Tooltip>
        </Box>
    );
}

export default function Header(props) {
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
                {/* no alt, the name is next to it */}
                <Box sx={{ gridArea: 'brand', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <img src="./logo.svg" alt="" width="34" height="34" />
                    <Typography component="h1" variant="h6" sx={{ fontWeight: 700 }}>
                        Cost Manager
                    </Typography>
                </Box>

                {/* tab 0 is the first screen */}
                <Tabs
                    value={props.tab}
                    onChange={(event, selectedTab) => props.onTabChange(selectedTab)}
                    variant="scrollable"
                    // same height as the bar
                    sx={{ gridArea: 'menu', minWidth: 0, '& .MuiTab-root': { minHeight: 64 } }}
                >
                    {TABS.map((label) => <Tab key={label} label={label} />)}
                </Tabs>

                {/* on the right */}
                <ModeButton isDark={props.mode === 'dark'} onToggle={props.onModeToggle} />
            </Box>
        </AppBar>
    );
}
