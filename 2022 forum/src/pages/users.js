import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Avatar from '@mui/material/Avatar'
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import Breadcrumbs from '../components/Breadcrumbs'
import TextField from '@mui/material/TextField';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';

export default function Users(props) {
    return (
        <Box>
            <Breadcrumbs data={[{ t: "首页", l: "/" }, { t: "用户" }]}></Breadcrumbs>
            <Stack sx={{ pt: 2 }} direction="row" justifyContent="space-between" alignItems="center">
                <Typography sx={{my:1}} variant="h5" component="div" gutterBottom>
                    用户
                </Typography>
                {
                    props.isUnderSm ? (
                        null
                    ) : (
                        <Stack direction="row" alignItems="center">
                            <TextField sx={{pr:0}} autoFocus label="键入用户名搜索" color="secondary" size="small"/>
                        </Stack>
                    )
                }
                
            </Stack>
            <Box>
                {
                    [
                        { n: "paawanbhatt" },
                        { n: "jay-admin" },
                        { n: "Dee", a: "https://try.nodebb.org/assets/uploads/profile/3-profileavatar.jpeg" },
                        { n: "carl", a: "https://try.nodebb.org/assets/uploads/profile/2-profileavatar.jpeg" },
                        { n: "admin" },
                    ].map((i, k) => (
                        <Box key={k} sx={{ display: "inline-block", verticalAlign: "top", mt: 2, width: 110, textAlign: "center" }}>
                            <Tooltip placement="top" title={i.n}>
                                <Avatar sx={{ width: 64, height: 64, fontSize: 30, m: "0 auto" }} src={i.a}>{i.n.charAt(0).toUpperCase()}</Avatar>
                            </Tooltip>
                            <Box sx={{ pt: 1 }}>
                                <Link sx={{ maxWidth: 80, fontSize: 14, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }} color="secondary" href={"/user/" + i.n}>{i.n}</Link>
                            </Box>
                        </Box>
                    ))
                }
            </Box>

            <Box sx={{my: 3}}>
                <Pagination count={10} color="primary" variant="outlined" shape="rounded" />
            </Box>
        </Box>
    )
}