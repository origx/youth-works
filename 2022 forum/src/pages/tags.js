import { Link } from 'react-router-dom';

import { useTheme, useMediaQuery } from '@mui/material';

import Box from '@mui/material/Box'
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';

import Breadcrumbs from '../components/Breadcrumbs'

export default function Tags() {
    const theme = useTheme();
	const isUnderMd = useMediaQuery(theme.breakpoints.down("md"))

    const TagsItemData = [
        { t: "C++", p: "654", l: "41232134531" },
        { t: "Golang", p: "114", l: "1231213" },
        { t: "Python", p: "914", l: "1232131231" },
        { t: "Rust", p: "14", l: "1232131231" },
        { t: "cpp", p: "14", l: "1232131231" },
        { t: "login", p: "14", l: "1232131231" },
        { t: "admin", p: "654", l: "41232134531" },
        { t: "users", p: "114", l: "1231213" },
        { t: "app", p: "914", l: "1232131231" },
        { t: "web", p: "14", l: "1232131231" },
        { t: "java", p: "14", l: "1232131231" },
    ]
    return (
        <Box>
            <Breadcrumbs data={[{ t: "首页", l: "/" }, { t: "标签" }]}></Breadcrumbs>
            <Stack sx={{ pt: 2 }} direction="row" justifyContent="space-between" alignItems="center">
                <Typography sx={{my:1}} variant="h5" component="div" gutterBottom>
                    全部标签
                </Typography>
                <Stack direction="row" alignItems="center">
                    <TextField sx={{ pr: 0 }} autoFocus label="键入标签名搜索" color="secondary" size="small" />
                </Stack>
            </Stack>
            <Box sx={{ py: 2 }}>
                <Alert severity="warning" variant="outlined" sx={{ bgcolor: "#fff" }}>
                    <AlertTitle sx={{ fontWeight: "900" }}>尚无标签</AlertTitle>
                    这里看起来空荡荡的。点击<strong><Link to="/">创建一个标签</Link></strong>。
                </Alert>
            </Box>

            <Grid container spacing={2}>
                {
                    TagsItemData.map((i, e) => (
                        <Grid key={e} xs={isUnderMd ? 6 : 3}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" component="div" gutterBottom>
                                        {i.t}
                                    </Typography>
                                    <Typography color="text.secondary" >
                                        {i.p} 个帖子
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))
                }
            </Grid>
            <Box sx={{my: 3}}>
                <Pagination count={10} color="primary" variant="outlined" shape="rounded" />
            </Box>
        </Box>
    )
}