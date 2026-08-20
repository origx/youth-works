import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Box from '@mui/material/Box'
import Breadcrumbs from '../components/Breadcrumbs'
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';


export default function Admin() {
    return (
        <Box>
            <Breadcrumbs data={[{ t: "首页", l: "/" }, { t: "管理" }]}></Breadcrumbs>
            <Box sx={{ py: 2 }}>
                <Alert severity="error" variant="outlined" sx={{ bgcolor: "#fff", mb:2 }}>
                    <AlertTitle sx={{ fontWeight: "900" }}>访问被拒绝</AlertTitle>
                    您似乎偶然发现了一个您无权访问的页面。
                </Alert>
                <Typography variant="h5" component="div" gutterBottom>
                    论坛设置
                </Typography>
                <Stack direction="row" alignItems="center">
                    <TextField sx={{ my: 1 }} label="论坛名称" defaultValue="FreeForum" color="secondary" />
                </Stack>
            </Box>
        </Box>

    )
}