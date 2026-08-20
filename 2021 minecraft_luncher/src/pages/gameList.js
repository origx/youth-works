import Paper from '@mui/material/Paper';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Avatar from '@mui/material/Avatar';
import ListItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Furnace from '../assets/Furnace.png'

import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

const options = [
    { version: '1.18.2', sec: "1.18.2 HD_U_H9" },
    { version: '1.18.3', sec: "1.18.3 HD_U_H9" },
    { version: '1.18.4', sec: "1.18.4 HD_U_H9" },
];

export default function GameList() {
    return (
        <Paper sx={{ overflow: "hidden", m: 2 }}>
            <RadioGroup
                defaultValue="0"
                name="radio-buttons-group"
            >
                {options.map((f, i) => (
                    <ListItem key={i}>
                        <FormControlLabel value={i} control={<Radio />} />
                        <ListItemIcon sx={{ pr: 1.5 }}>
                            <Avatar variant="square" alt="block" src={Furnace} />
                        </ListItemIcon>
                        <ListItemText sx={{ py: 1 }} primary={f.version} secondary={f.sec} />
                        <IconButton edge="end">
                            <DeleteIcon />
                        </IconButton>
                    </ListItem>
                ))}
            </RadioGroup>
        </Paper>
    )
}