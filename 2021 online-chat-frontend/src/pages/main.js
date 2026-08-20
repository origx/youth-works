import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Link from '@mui/material/Link';
import Avatar from '@mui/material/Avatar';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Badge from '@mui/material/Badge';

export default function Main() {
    return (
        <Box sx={{ p: 3,pt:5 }}>
            {/* <Breadcrumbs sx={{ mb: 3 }} separator={<NavigateNextIcon fontSize="small" />}>
                <Link underline="hover" key="1" color="inherit" href="/">
                    OnlineChat!
                </Link>
                <Typography key="3" color="text.primary">
                    ChatRoom
                </Typography>
            </Breadcrumbs> */}
            <Box sx={{ display: "block",pb:3 }}>
                <Box sx={{ display: "inline-flex" }}>
                <Badge color="success" badgeContent={1} variant="dot" anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
                    <Avatar sx={{ height: 50, width: 50, fontSize: 25, bgcolor: "#3f51b5" }}>Y</Avatar>
                    </Badge>
                    <Box sx={{ alignItems: "center", ml: 2 }}>
                        <Link>YuanYuBo</Link>
                        <Paper sx={{ px: 2.5, py: 1.5, mt: 1, borderRadius: "10px 25px 25px 25px" }}>
                            Hello World
                        </Paper>
                    </Box>
                </Box>
            </Box>
            <TextField sx={{ mt: 4 }} fullWidth label="Input Message To Send" variant="outlined" />
        </Box>
    );
}