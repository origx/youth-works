import React from 'react';

import { useTheme, useMediaQuery } from '@mui/material';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Pagination from '@mui/material/Pagination';

import TopicIcon from '@mui/icons-material/Topic';
import LocalPostOfficeIcon from '@mui/icons-material/LocalPostOffice';

import Breadcrumbs from '../components/Breadcrumbs'

export default function Categories() {
    const theme = useTheme();
	const isUnderMd = useMediaQuery(theme.breakpoints.down("md"))
	const isUnderSm = useMediaQuery(theme.breakpoints.down("sm"))

    return (
        <Box>
            <Breadcrumbs data={[{t:"首页",l:"/"},{t:"板块"}]}></Breadcrumbs>
            <Grid sx={{ mt:2 }} container spacing={{ xs: 1, sm: 2, md: 3 }}>
                {
                    [
                        { t: "Announce 网站公告", ic:"关于我群组群组群组群组群组群组群组群组群组群组群组群组群组群组群组群组群组群组公告", bgc: "#fda34b", i: "0000", l: "jkhkljk",d:{posts:1,topics:2} },
                        { t: "Announce 网站公告", ic:"关于我们社区的公告", bgc: "#5f40f7", i: "0000", l: "jkhkljk",d:{posts:1,topics:2} },
                        { t: "Announce 网站公告", ic:"关于我们社区的公告", bgc: "#d598fa", i: "0000", l: "jkhkljk",d:{posts:1,topics:2} },
                        { t: "Announce 网站公告", ic:"关于我们社区的公告", bgc: "#31aa5a", i: "0000", l: "jkhkljk",d:{posts:1,topics:2} }
                    ].map((i, e) => (
                        <Grid key={e} xs={isUnderSm ? 12 : isUnderMd ? 6 : 4}>
                            <Card sx={{ bgcolor: i.bgc, minHeight:"200px"}}>
                                <CardContent>
                                    <Typography sx={{ fontSize: 14 }} color="#fff" gutterBottom>
                                        <Badge color="secondary" badgeContent={i.d.topics}>
                                            <TopicIcon />
                                        </Badge>
                                        <Badge sx={{ml: 2}} color="secondary" badgeContent={i.d.posts}>
                                            <LocalPostOfficeIcon />
                                        </Badge>
                                    </Typography>
                                    <Typography variant="h5" color="#fff" component="div">
                                        {i.t}
                                    </Typography>
                                    <Typography sx={{ mb: 1.5 }} color="#fff">
                                        {i.ic}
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