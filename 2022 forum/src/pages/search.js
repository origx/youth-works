import React from 'react';

import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

import Breadcrumbs from '../components/Breadcrumbs'

export default function Search() {
    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
      setAge(event.target.value);
    };
    return (
        <Box>
            <Breadcrumbs data={[{ t: "首页", l: "/" }, { t: "搜索" }]}></Breadcrumbs>
            <Box sx={{ pt: 2 }}>
                <Grid sx={{ alignItems: "center" }} container spacing={2}>
                    <Grid xs={7}>
                        <TextField autoFocus label="搜索帖子标题" fullWidth />
                    </Grid>
                    <Grid xs={5}>
                        <FormControl fullWidth>
                            <InputLabel>所在版块(选填)</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={age}
                                label="所在版块(选填)"
                                onChange={handleChange}
                            >
                                <MenuItem value={10}>Ten</MenuItem>
                                <MenuItem value={20}>Twenty</MenuItem>
                                <MenuItem value={30}>Thirty</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Button sx={{ mt: 3, mx: 1, py: 2 }} size="large" fullWidth variant="contained">搜索</Button>
                </Grid>
            </Box>
        </Box>
    )
}