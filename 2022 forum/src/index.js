import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Global } from '@emotion/react'
import App from './App';
import './index.css'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { blue, grey } from '@mui/material/colors';

const theme = createTheme({
	palette: {
		primary: blue,
		secondary: blue,
		white:{
			main:"#fff"
		}
	},
});

const GlobalStyle = {
	'body': {
		background: grey[50]
	},
	'a': {
		color: blue[500],
	}
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<ThemeProvider theme={theme}>
				<Global styles={GlobalStyle} />
				<App />
			</ThemeProvider>
		</BrowserRouter>
	</React.StrictMode>
);