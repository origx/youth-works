import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';

import { GlobalContext } from './services/hooks';
import { checkIsLogin } from './services/auth';

import ComponentAppBar from './components/appBar';
import ComponentDrawer from './components/drawer';

import PageNothing from './pages/nothing';
import PageMain from './pages/main';
import PageSetting from './pages/setting'
import { Login as PageLogin } from './pages/auth';

import Box from '@mui/material/Box';

import { useTheme,useMediaQuery } from '@mui/material'

export default function App() {
	let {
		isDrawerShow,
	} = useContext(GlobalContext)

	const theme = useTheme()
    const isDownSm =  useMediaQuery(theme.breakpoints.down('sm'))

	return (
		<Box sx={{ flexGrow: 1 }}>
			<ComponentAppBar isDownSm={isDownSm} data={{ siteName: "OnlineChat!" }} isLogin={checkIsLogin()} />
			<ComponentDrawer isDownSm={isDownSm} isDrawerShow={isDrawerShow}>
				<Routes>
					<Route path='/' element={<PageMain />} />
					<Route path='/login' element={<PageLogin />} />
					<Route path='/setting' element={<PageSetting />} />
					<Route path='*' element={<PageNothing />} />
				</Routes>
			</ComponentDrawer>
		</Box>
	);
}