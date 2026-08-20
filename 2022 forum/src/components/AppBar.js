import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Badge from '@mui/material/Badge';
import MenuList from '@mui/material/MenuList'
import ListItemText from '@mui/material/ListItemText';
import Drawer from '@mui/material/Drawer';
import ListItemIcon from '@mui/material/ListItemIcon';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import { styled } from '@mui/material/styles';

import DraftsIcon from '@mui/icons-material/Drafts';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ViewListIcon from '@mui/icons-material/ViewList';
import InboxIcon from '@mui/icons-material/Inbox';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import SettingsIcon from '@mui/icons-material/Settings';
import CancelIcon from '@mui/icons-material/Cancel';
import StyleIcon from '@mui/icons-material/Style';

import { blue } from '@mui/material/colors';

export default function CAppBar(props) {
    const [isDrawerShow, setIsDrawerShow] = useState(false)
    const [menuAnchorEl, setMenuAnchorEl] = useState(null);

    const StyledBadge = styled(Badge)(({ theme }) => ({
        '& .MuiBadge-badge': {
            right: 15,
            top: 12,
            border: `2px solid ${theme.palette.background.paper}`,
            padding: '0 4px',
        },
    }));

    const isMenuOpen = Boolean(menuAnchorEl);

    const menuHandleClick = (event) => {
        setMenuAnchorEl(event.currentTarget);
    };

    const menuHandleClose = () => {
        setMenuAnchorEl(null);
    };

    const Round = (props) => (
        <Box sx={{ borderRadius: "100%", bgcolor: props.color, p: 1 }} />
    )

    const AppBarItemData = [
        { t: "板块", i: <ViewListIcon fontSize="small" />, l: "/categories" },
        { t: "未读", i: <InboxIcon fontSize="small" />, l: "/unread" },
        { t: "最新", i: <WatchLaterIcon fontSize="small" />, l: "/recent" },
        { t: "热门", i: <WhatshotIcon fontSize="small" />, l: "/popular" },
        { t: "群组", i: <PeopleIcon fontSize="small" />, l: "/groups" },
        { t: "标签", i: <StyleIcon fontSize="small" />, l: "/tags" },
        { t: "用户", i: <PersonIcon fontSize="small" />, l: "/users" },
        { t: "管理", i: <MiscellaneousServicesIcon fontSize="small" />, l: "/admin" },
        { t: "搜索", i: <ManageSearchIcon fontSize="small" />, l: "/search" }
    ]

    const AppBarUserMenuItemData = [
        { t: props.userData.userName, i: <Round color="#4caf50" /> },
        { t: "在线", i: <Round color="#4caf50" /> },
        { t: "离开", i: <Round color="#ff6d00" /> },
        { t: "请勿打扰", i: <Round color="#f44336" /> },
        { t: "隐身", i: <Round color="#555555" /> },
        { t: "编辑个人资料", i: <BorderColorIcon fontSize="small" /> },
        { t: "设置", i: <SettingsIcon fontSize="small" /> },
        { t: "注销", i: <CancelIcon fontSize="small" /> }
    ]

    return (
        <AppBar position="fixed" elevation={2}>
            <Toolbar>
                {
                    props.isUnderMd ? (
                        <IconButton onClick={() => setIsDrawerShow(!isDrawerShow)} size="large" color="inherit" sx={{ mr: props.isUnderMd ? 1 : 2 }}>
                            <MenuIcon />
                        </IconButton>
                    ) : (null)
                }

                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    <Link className='big_title' to={'/'}>FreeForum</Link>
                    {
                        !props.isUnderMd ? (
                            AppBarItemData.map((i, e) => (
                                <Tooltip key={e} title={i.t}>
                                    <Link style={{ color: "#fff" }} to={i.l}>
                                        <IconButton color="inherit" sx={{ mr: 1, ml: e === 0 ? 2 : 0 }}>{i.i}</IconButton>
                                    </Link>
                                </Tooltip>
                            ))) : (
                            <Drawer open={isDrawerShow} onClose={() => setIsDrawerShow(!isDrawerShow)}>
                                <List>
                                    {AppBarItemData.map((i, e) => (
                                        <Link key={e} style={{ color: "#000",textDecoration:"none" }} to={i.l}>
                                            <ListItem onClick={() => setIsDrawerShow(!isDrawerShow)} sx={{ width: "200px" }} disablePadding>
                                                <ListItemButton>
                                                    <ListItemIcon sx={{ pl:2 }}>
                                                        {i.i}
                                                    </ListItemIcon>
                                                    <ListItemText primary={i.t} />
                                                </ListItemButton>
                                            </ListItem>
                                        </Link>
                                    ))}
                                </List>
                            </Drawer>
                        )
                    }
                </Typography>
                <IconButton color="inherit" sx={{ mr: 1 }}><NotificationsIcon fontSize="small" /></IconButton>
                <StyledBadge badgeContent={4} color="secondary">
                    <IconButton color="inherit" sx={{ mr: 1 }}><DraftsIcon fontSize="small" /></IconButton>
                </StyledBadge>
                <IconButton color='inherit' onClick={menuHandleClick}>
                    <Avatar sx={{ width: "30px", height: "30px", bgcolor: blue[800], fontSize: "18px" }}>{props.userData.userName.substr(0, 1)}</Avatar>
                </IconButton>
                <Menu anchorEl={menuAnchorEl} open={isMenuOpen} onClose={menuHandleClose}>
                    <MenuList sx={{ p: 0 }} dense>
                        {
                            AppBarUserMenuItemData.map((i, l) => (
                                <Box key={l} >
                                    <MenuItem onClick={menuHandleClose} sx={{ pr: 5 }}>
                                        <ListItemIcon>
                                            {i.i}
                                        </ListItemIcon>
                                        <ListItemText>{i.t}</ListItemText>
                                    </MenuItem>
                                    {l === 0 || l === 4 || l === 6 ? <Divider /> : null}
                                </Box>
                            ))
                        }
                    </MenuList>
                </Menu>
            </Toolbar>
        </AppBar>
    )
}