import React, {useState} from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import ListSubheader from '@mui/material/ListSubheader';
import Divider from '@mui/material/Divider';
import Button from "@mui/material/Button";
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';

import SettingsIcon from '@mui/icons-material/Settings';
import DownloadIcon from '@mui/icons-material/Download';
import ViewListIcon from '@mui/icons-material/ViewList';

import img from './assets/player_01.png'
import Furnace from './assets/Furnace.png'

export default function AppDrawer() {
    const [openDialog, setOpenDialog] = useState(false);
    const handleClickOpenDialog = () => {
        setOpenDialog(true);
    };
    const handleCloseDialog = () => {
        setOpenDialog(false);
    };
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 240,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: 240,
                    boxSizing: 'border-box'
                },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <ListSubheader component="div" id="nested-list-subheader">
                    账户设置
                </ListSubheader>

                <Tooltip title="登录 Minecraft 所使用的账户">
                    <ListItemButton onClick={() => handleClickOpenDialog()}>
                        <ListItemIcon>
                            <Avatar variant="rounded" src={img} />
                        </ListItemIcon>
                        <ListItemText primary="WangHaoran" secondary="离线模式" />
                    </ListItemButton>
                </Tooltip>

                <Divider />
                <ListSubheader component="div" id="nested-list-subheader">
                    游戏设置
                </ListSubheader>
                <MenuItem sx={{ pr: 8 }}>
                    <ListItemIcon sx={{ pr: 1.5 }}>
                        <Avatar variant="square" alt="block" src={Furnace} />
                    </ListItemIcon>
                    <ListItemText sx={{ py: 1 }}>
                        <Box>1.18.3</Box>
                        <Box sx={{ color: "#999", fontSize: 14 }}>555</Box>
                    </ListItemText>
                </MenuItem>
                    <ListItem disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                <ViewListIcon />
                            </ListItemIcon>
                            <ListItemText primary="版本列表" />
                        </ListItemButton>
                    </ListItem>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <DownloadIcon />
                        </ListItemIcon>
                        <ListItemText primary="下载" />
                    </ListItemButton>
                </ListItem>
                <Divider />
                <ListSubheader component="div" id="nested-list-subheader">
                    通用
                </ListSubheader>
                <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <SettingsIcon />
                        </ListItemIcon>
                        <ListItemText primary="设置" />
                    </ListItemButton>
                </ListItem>
            </Box>
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
            >
                <DialogTitle>修改离线模式账户</DialogTitle>
                <DialogContent sx={{minWidth:"450px"}}>
                    
                <TextField sx={{mt:1}} fullWidth label="用户名" variant="outlined" />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>确定</Button>
                    <Button onClick={handleCloseDialog}>取消</Button>
                </DialogActions>
            </Dialog>
        </Drawer>
    );
}