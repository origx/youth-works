import { useContext } from 'react'

import { GlobalContext } from '../services/hooks';

import Drawer from '@mui/material/Drawer'
import Toolbar from '@mui/material/Toolbar'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'

import InboxIcon from '@mui/icons-material/Inbox'
import MailIcon from '@mui/icons-material/Mail'

export default function ComponentDrawer(props) {
    let {
		setIsDrawerShow
	} = useContext(GlobalContext)

    const DrawerClose = () => {
        setIsDrawerShow(!props.isDrawerShow)
    }

    const DrawerStyle = (theme) => ({
        [theme.breakpoints.up('sm')]: {
            width: 240,
            flexShrink: 0,
            boxSizing: 'border-box',
            position: "fixed",
            transition: ".3s",
            left: props.isDrawerShow ? 0 : -240,
        }
    })
    const DrawerPaperStyle = (theme) => ({
        [theme.breakpoints.up('sm')]: {
            '& .MuiDrawer-paper': DrawerStyle
        }
    })
    const DrawerUnderBox = (theme) => ({
        mt: 8,
        transition: ".3s",
        flexGrow: 1,
        [theme.breakpoints.up('sm')]: {
            ml: props.isDrawerShow ? "240px" : "0"
        },
    })
    return (
        <>
            <Drawer 
                open={props.isDownSm ? props.isDrawerShow : null} 
                onClose={DrawerClose} 
                variant={props.isDownSm ? null : "permanent"} 
                sx={[DrawerStyle, DrawerPaperStyle]}
            >
                {
                    props.isDownSm ? null : <Toolbar />
                }
                <Box sx={props.isDownSm ? { width:250 } : null}>
                    <List>
                        {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
                            <ListItem key={text} disablePadding>
                                <ListItemButton>
                                    <ListItemIcon>
                                        {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                                    </ListItemIcon>
                                    <ListItemText primary={text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
            <Box sx={DrawerUnderBox}>
                {props.children}
            </Box>
        </>
    );
}