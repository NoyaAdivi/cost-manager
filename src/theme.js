// MUI theme
import { createTheme } from '@mui/material/styles';

// light and dark colors
const PALETTES = {
    light: {
        primary: { main: '#2f4557' },
        secondary: { main: '#9a6f38' },
        // page and cards
        background: { default: '#f3f4f5', paper: '#ffffff' },
        text: { primary: '#1f262c', secondary: '#5b656e' },
        divider: '#dde1e4'
    },
    // dark mode
    dark: {
        primary: { main: '#9db8ca' },
        secondary: { main: '#cfa46a' },
        background: { default: '#14181c', paper: '#1d2328' },
        // off-white text
        text: { primary: '#e6e9eb', secondary: '#a0a9b1' },
        divider: '#313940'
    }
};

// mode is 'light' or 'dark'
export function createAppTheme(mode) {
    return createTheme({
        palette: { mode: mode, ...PALETTES[mode] },
        shape: { borderRadius: 8 },
        typography: {
            fontFamily: 'Inter, Arial, sans-serif',
            // MUI buttons are uppercase by default
            button: { textTransform: 'none', fontWeight: 500 }
        },
        // no shadows
        components: {
            MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
            MuiButton: { defaultProps: { disableElevation: true } }
        }
    });
}
