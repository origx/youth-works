import React from 'react';
import { Link } from 'react-router-dom';

import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

export default function Nothing(props) {
    return (
        <Box sx={{ pt: props.isUnderMd ? props.isUnderSm ? 3 : 4 : 5 }}>
            <Alert severity="warning" variant="outlined" sx={{ bgcolor:"#fff" }}>
                <AlertTitle sx={{ fontWeight: "900" }}>找不到页面</AlertTitle>
                你访问的页面不存在，请确保网址正确和完整性。点击<strong><Link to="/">返回主页</Link></strong>。
            </Alert>
        </Box>
    );
}