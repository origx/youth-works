import React, { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import CircularProgress from '@mui/material/CircularProgress';

import { useTheme, useMediaQuery } from '@mui/material';

import AppBar from './components/AppBar';

export default function App() {
	const Categories = lazy(() => import('./pages/categories'));
    const Recent = lazy(() => import('./pages/recent'));
    const Search = lazy(() => import('./pages/search'));
    const Groups = lazy(() => import('./pages/groups'));
    const Unread = lazy(() => import('./pages/unread'));
    const Popular = lazy(() => import('./pages/popular'));
    const Tags = lazy(() => import('./pages/tags'));
    const Users = lazy(() => import('./pages/users'));
    const Admin = lazy(() => import('./pages/admin'));
    const Login = lazy(() => import('./pages/login'));
    const Register = lazy(() => import('./pages/register'));
    const Nothing = lazy(() => import('./pages/404'));

	const theme = useTheme();
	const isUnderMd = useMediaQuery(theme.breakpoints.down("md"))
	const isUnderSm = useMediaQuery(theme.breakpoints.down("sm"))
	const LazyLoad = () => (
		<Box sx={{ display:"flex",justifyContent:"center",pt:20 }}>
			<CircularProgress />
		</Box>
	)

    const RouteItemData = [
        {p: '/', e:<Navigate to="/categories" />},
        {p: '/categories', e:<Categories />},
        {p: '/unread', e:<Unread />},
        {p: '/recent', e:<Recent />},
        {p: '/tags', e:<Tags />},
        {p: '/popular', e:<Popular isUnderSm={isUnderSm} />},
        {p: '/users', e:<Users isUnderSm={isUnderSm} />},
        {p: '/groups', e:<Groups />},
        {p: '/admin', e:<Admin />},
        {p: '/search', e:<Search />},
        {p: '/login', e:<Login />},
        {p: '/register', e:<Register />},
        {p: '*', e:<Nothing isUnderSm={isUnderSm} isUnderMd={isUnderMd} />}
    ]
	return (
		<Box sx={{ flexGrow: 1 }}>
			<AppBar userData={{ isLogin: true, userName: "Admin", userAvater: "" }} isUnderSm={isUnderSm} isUnderMd={isUnderMd} />
			<Container maxWidth="lg" sx={{ mt: isUnderSm ? 7 : 8, px: 2 }}>
				<Routes>
                    {
                        RouteItemData.map((i, e) => (
                            <Route key={e} path={i.p} element={
                                <Suspense fallback={<LazyLoad />}>
                                    {i.e}
						        </Suspense>}
                            />
                        ))
                    }
				</Routes>
			</Container>
		</Box>
	);
}
