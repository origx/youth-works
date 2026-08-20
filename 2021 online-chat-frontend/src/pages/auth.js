import { Link } from 'react-router-dom'

import Avatar from '@mui/material/Avatar'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import FormControl from '@mui/material/FormControl'

import { indigo, pink } from '@mui/material/colors';

import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

export function Login() {
    return (
        <Card sx={{ maxWidth: 400, mx: "auto", mt: 20 }}>
            <CardContent sx={{ p: 4, pt: 3, pb: 3 }}>
                <Avatar sx={{ bgcolor: pink[500], mx: "auto", my: 1 }}>
                    <LockOutlinedIcon />
                </Avatar>
                <Typography sx={{ textAlign: "center" }} component="h1" variant="h5">
                    登录 OnlineChat
                </Typography>
                <form>
                <FormControl margin="normal" fullWidth>
                    <TextField required type="text" label="姓名" variant="standard" autoFocus />
                    <TextField required type="password" sx={{ mt: 2 }} label="密码" variant="standard" />
                    <Button variant="contained" fullWidth sx={{ mt: 3 }} type="submit">登录</Button>
                </FormControl>
            </form>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "space-between", fontSize: "14px", px: 2, pb: 2 }}>
                {[{title:"这是什么",to:""},{title:"获取密码",to:""}].map((i) => (
                    <Link to={i.to} style={{ color: indigo[500] }}>{i.title}</Link>
                ))}
            </CardActions>
        </Card>
    )
}