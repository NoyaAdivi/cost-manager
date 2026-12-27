// edit and delete buttons for one item
import { useState } from 'react';
import {
    Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Tooltip
} from '@mui/material';
// pencil and trash can
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CostForm from './CostForm.jsx';
import { CATEGORY_NAMES, formatSum } from '../constants.js';

export default function CostActions(props) {
    const { db, cost } = props;

    // 'edit', 'delete' or '' when closed
    const [openDialog, setOpenDialog] = useState('');

    // close without saving
    function close() {
        setOpenDialog('');
    }

    // save the changes
    function save(editedCost) {
        db.updateCost(cost.id, editedCost);
        close();
        props.onDataChange('The cost item was updated');
    }

    // delete after confirm
    function remove() {
        db.deleteCost(cost.id);
        close();
        props.onDataChange('The cost item was deleted');
    }

    return (
        <Box sx={{ whiteSpace: 'nowrap' }}>
            {/* pencil button */}
            <Tooltip title="Edit">
                <IconButton
                    size="small"
                    aria-label="Edit"
                    // opens the form
                    onClick={() => setOpenDialog('edit')}
                >
                    <EditIcon fontSize="small" />
                </IconButton>
            </Tooltip>
            {/* trash button */}
            <Tooltip title="Delete">
                <IconButton
                    size="small"
                    aria-label="Delete"
                    // ask before deleting
                    onClick={() => setOpenDialog('delete')}
                >
                    <DeleteIcon fontSize="small" />
                </IconButton>
            </Tooltip>

            {/* same form as in Add cost */}
            <Dialog open={openDialog === 'edit'} onClose={close} fullWidth maxWidth="sm">
                <DialogTitle>Edit cost item</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 1 }}>
                        <CostForm
                            // date stays the same
                            initialCost={cost}
                            submitText="Save changes"
                            onSave={save}
                        />
                    </Box>
                </DialogContent>
                {/* closes without saving */}
                <DialogActions>
                    <Button onClick={close}>Cancel</Button>
                </DialogActions>
            </Dialog>

            {/* delete dialog, there is no undo */}
            <Dialog open={openDialog === 'delete'} onClose={close}>
                <DialogTitle>Delete this cost item?</DialogTitle>
                <DialogContent>
                    {/* no description, show category */}
                    {cost.description || CATEGORY_NAMES[cost.category]}{' '}
                    {formatSum(cost.sum, cost.currency)}
                </DialogContent>
                <DialogActions>
                    <Button onClick={close}>Cancel</Button>
                    {/* red because there is no undo */}
                    <Button color="error" variant="contained" onClick={remove}>Delete</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
