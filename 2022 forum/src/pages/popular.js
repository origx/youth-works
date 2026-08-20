import React from 'react';

import Box from '@mui/material/Box';

import Breadcrumbs from '../components/Breadcrumbs'
import PostList from '../components/PostList'

export default function Popular(props) {
    const PopularPost = [
        { t: "Windows 10 Installation Guide/Help", a: "Luchris", l: "12093", c: "", tag: [""] },
        { t: "Windows 10 Installation Guide/Help", a: "Luchris", l: "12093", c: "", tag: [""] }
    ]

    return (
        <Box>
            <Breadcrumbs data={[{ t: "首页", l: "/" }, { t: "热门" }]}></Breadcrumbs>
            <PostList Posts={PopularPost}/>
        </Box>
    )
}