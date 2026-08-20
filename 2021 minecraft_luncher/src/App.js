import * as React from 'react';

import Box from '@mui/material/Box';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

import Drawer from './drawer';

import Starter from './starter'

const options = [
    { version: '1.18.2', sec: "1.18.2 HD_U_H9" },
    { version: '1.18.3', sec: "1.18.3 HD_U_H9" },
    { version: '1.18.4', sec: "1.18.4 HD_U_H9" },
];

export default function App() {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="fixed" sx={{ zIndex: 1201 }}>
                    <Toolbar >
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            Minecraft Luncher
                        </Typography>
                    </Toolbar>
                </AppBar>
            </Box>
            <Drawer />
            <Box sx={{ ml: "240px" }}>
                <Toolbar />
                <Starter versionList={options}/>
            </Box>
        </Box>
    );
}