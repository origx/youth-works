import * as React from 'react';
import Box from '@mui/material/Box';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from "@mui/material/Button";
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import Avatar from '@mui/material/Avatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import LinearProgress from '@mui/material/LinearProgress';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import Furnace from './assets/Furnace.png'

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function Starter(props) {
    const [openDialog, setOpenDialog] = React.useState(false);
    const handleClickOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };
    // 目录框开关钩子
    const [menuAnchorEl, setMenuAnchorEl] = React.useState(null);
    // 选择项的钩子
    const [selectedIndex, setSelectedIndex] = React.useState(1);
    // 打开版本选项目录
    const handleMenuOpen = (event) => {
        setMenuAnchorEl(event.currentTarget);
    };
    // 目录内点击关闭
    const handleMenuItemClick = (event, index) => {
        setSelectedIndex(index);
        setMenuAnchorEl(null);
        console.log(event);
    };
    // 目录关闭
    const handleMenuClose = () => {
        setMenuAnchorEl(null);
    };
    return (
        <Box sx={{ flexGrow: 1 }}>
                <ButtonGroup sx={{ position: "fixed", bottom: 20, right: 20 }} variant="contained">
                    <Tooltip title="启动此游戏版本">
                        <Button onClick={handleClickOpenDialog} sx={{ display: "block", textAlign: "center", px: 8 }} size="large" variant="contained">
                            <Box sx={{ fontSize: 16, lineHeight: 1.5 }}>启动游戏</Box>
                            <Box sx={{ fontSize: 13, lineHeight: 1.5 }}>{props.versionList[selectedIndex].version}</Box>
                        </Button>
                    </Tooltip>
                    <Tooltip title="选择更多安装版本">
                        <Button onClick={handleMenuOpen} sx={{ p: 0 }}><ArrowDropUpIcon /></Button>
                    </Tooltip>
                </ButtonGroup>
            <Menu
                anchorEl={menuAnchorEl}
                open={Boolean(menuAnchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                    style: {
                        maxHeight: 500,
                    }
                }}
            >
                {props.versionList.map((f, i) => (
                    <Box key={i}>
                        <MenuItem sx={{ pr: 8 }} selected={i === selectedIndex} onClick={(e) => handleMenuItemClick(e, i)}>
                            <ListItemIcon sx={{ pr: 1.5 }}>
                                <Avatar variant="square" alt="block" src={Furnace} />
                            </ListItemIcon>
                            <ListItemText sx={{ py: 1 }}>
                                <Box>{f.version}</Box>
                                <Box sx={{color:"#999",fontSize:14}}>{f.sec}</Box>
                            </ListItemText>
                        </MenuItem>
                    </Box>
                ))}
            </Menu>
            <Dialog
                open={openDialog}
                TransitionComponent={Transition}
                keepMounted
            >
                <DialogTitle>启动游戏</DialogTitle>
                <DialogContent sx={{minWidth:"450px"}}>
                    <LinearProgress />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>取消</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}