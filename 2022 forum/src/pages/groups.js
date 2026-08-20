import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

import Breadcrumbs from '../components/Breadcrumbs'

export default function Group() {
    return (
        <Box>
            <Breadcrumbs data={[{t:"首页",l:"/"},{t:"群组"}]}></Breadcrumbs>
            <Stack sx={{ pt: 2 }} direction="row" justifyContent="space-between" alignItems="center">
                <Typography sx={{my:1}} variant="h5" component="div" gutterBottom>
                    群组
                </Typography>
                <Stack direction="row" alignItems="center">
                    <TextField sx={{ pr: 0 }} autoFocus label="键入群组名搜索" color="secondary" size="small" />
                </Stack>
            </Stack>
        </Box>
    )
}