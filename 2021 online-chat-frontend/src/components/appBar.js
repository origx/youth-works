import React,{ useContext } from 'react';
import { Link } from 'react-router-dom';

import { GlobalContext } from '../services/hooks'

import Box from '@mui/material/Box'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

import SettingsIcon from '@mui/icons-material/Settings'
import MenuIcon from '@mui/icons-material/Menu'

export default function ComponentAppBar(props) {
    let {
		isDrawerShow,
        setIsDrawerShow,
	} = useContext(GlobalContext)
    return (
        <AppBar position="fixed" sx={ props.isDownSm ? null : {zIndex: (theme) => theme.zIndex.drawer + 1} }>
            <Toolbar>
                <IconButton onClick={() => setIsDrawerShow(!isDrawerShow)} size="large" color="inherit" sx={{ mr: 2 }}>
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    {props.data.siteName}
                </Typography>
                <Box>
                    {
                        props.isLogin ? (
                            <Link to="/setting" style={{ color: "#fff" }}>
                            <IconButton size="large" color="inherit" edge="start" sx={{ mr: 1.5 }}>
                                <SettingsIcon />
                            </IconButton>
                        </Link>
                        ) : (
                            null
                        )
                    }
                </Box>
            </Toolbar>
        </AppBar>
    );
}