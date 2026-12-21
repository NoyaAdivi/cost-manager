// reusable select
import { MenuItem, TextField } from '@mui/material';

// options = [{ value, label }]
export default function SelectField(props) {
    return (
        <TextField
            select
            label={props.label}
            value={props.value}
            // pass only the value
            onChange={(event) => props.onChange(event.target.value)}
            fullWidth
        >
            {/* the list */}
            {props.options.map((option) => (
                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
        </TextField>
    );
}
