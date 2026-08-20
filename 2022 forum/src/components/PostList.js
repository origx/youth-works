import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { useTheme, useMediaQuery } from '@mui/material';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import MenuList from '@mui/material/MenuList';
import ListItemIcon from '@mui/material/ListItemIcon';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Stack from '@mui/material/Stack';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import FilterListIcon from '@mui/icons-material/FilterList';
import SettingsIcon from '@mui/icons-material/Settings';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import Check from '@mui/icons-material/Check';


export default function PostList(props) {
    const theme = useTheme();
	const isUnderSm = useMediaQuery(theme.breakpoints.down("sm"))

    const [sortByMenuAnchorEl, setSortByMenuAnchorEl] = useState(null);
    const isSortByMenuOpen = Boolean(sortByMenuAnchorEl);
    const sortByMenuHandleClick = (event) => {
        setSortByMenuAnchorEl(event.currentTarget);
    };
    const sortByMenuHandleClose = () => {
        setSortByMenuAnchorEl(null);
    };

    return (
        <Card sx={{ mt: 2.5 }}>
            <Box sx={{ px: 2, py: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" >
                    <Link to={'/login'}>
                        <Button variant="contained">登录以发表</Button>
                    </Link>
                    <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={0.5}>
                        <IconButton><VisibilityOffIcon fontSize="small" /></IconButton>
                        <IconButton><SettingsIcon fontSize="small" /></IconButton>
                        {
                            isUnderSm ? (
                                <IconButton onClick={sortByMenuHandleClick}><FilterListIcon fontSize="small" /></IconButton>
                            ) : (
                                <Button variant="contained" color='white' onClick={sortByMenuHandleClick} startIcon={<FilterListIcon fontSize="small" />} endIcon={<ArrowDropDownIcon fontSize="small" />}>从最旧到最新</Button>
                            )
                        }
                        <Menu anchorEl={sortByMenuAnchorEl} open={isSortByMenuOpen} onClose={sortByMenuHandleClose}>
                            <MenuList sx={{ p: 0 }} dense>
                                {
                                    [
                                        { t: "从最新到最旧", i: false, o: "" },
                                        { t: "从最旧到最新", i: true, o: "" },
                                        { t: "最多的回复", i: false, o: "" },
                                        { t: "最多的票数", i: false, o: "" },
                                        { t: "最多浏览", i: false, o: "" },
                                    ].map((i, l) => (
                                        <MenuItem key={l} onClick={sortByMenuHandleClose} sx={{ pr: 4 }}>
                                            {i.i ? (
                                                <>
                                                    <ListItemIcon>
                                                        <Check />
                                                    </ListItemIcon>
                                                    <ListItemText>{i.t}</ListItemText>
                                                </>
                                            ) : (
                                                <ListItemText inset>{i.t}</ListItemText>
                                            )}
                                        </MenuItem>
                                    ))
                                }
                            </MenuList>
                        </Menu>
                    </Stack>
                </Stack>
            </Box>
            <Divider />
            {
                props.Posts.map((i, e) => (
                    <>
                        {e === 0 ? null : <Divider light />}
                        <ListItem>
                            <ListItemAvatar>
                                <Avatar>{i.a[0]}</Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={i.t} secondary="Jan 9, 2014" />
                        </ListItem>
                    </>
                ))
            }
        </Card>
    )
}