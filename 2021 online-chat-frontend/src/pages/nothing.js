import React from 'react';

import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

import SadIcon from '@mui/icons-material/SentimentVeryDissatisfied';

export default function Nothing() {
    return (
        <Box sx={{ textAlign: "center", pt: 10, color: "rgba(102, 102, 102, 0.38)" }}>
            <SadIcon sx={{ width: "160px", height: "160px" }} />
            <Typography component="h1" variant="h5">
                页面不存在
            </Typography>
        </Box>
    );
}