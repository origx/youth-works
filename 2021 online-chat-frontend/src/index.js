import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import GlobalHooks from './services/hooks';

import { Global } from '@emotion/react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { indigo, pink, grey } from '@mui/material/colors';

import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
const GlobalStyle = () => ({
	"*": {
		padding: 0,
		margin: 0,
	},
	"body": {
		background: grey[100]
	}
});
const PrimaryTheme = createTheme({
	palette: {
		primary: {
			main: indigo[500],
		},
		secondary: {
			main: pink[500],
		},
	},
});
root.render(
	<React.StrictMode>
		<GlobalHooks>
			<ThemeProvider theme={PrimaryTheme}>
				<BrowserRouter>
					<Global styles={GlobalStyle} />
					<App />
				</BrowserRouter>
			</ThemeProvider>
		</GlobalHooks>
	</React.StrictMode>
);