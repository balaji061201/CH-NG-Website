import { createElement } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { RouterProvider } from 'react-router';
import theme from '../theme';
import { router } from '../routes';

export default function Providers() {
  return createElement(ThemeProvider, { theme }, 
    <CssBaseline />,
    <RouterProvider router={router} />
  );
}
