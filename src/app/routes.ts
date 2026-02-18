import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import Chronology from './pages/Chronology';
import FactCheckVault from './pages/FactCheckVault';
import Legacy from './pages/Legacy';
import MediaCentre from './pages/MediaCentre';
import DocumentsLibrary from './pages/DocumentsLibrary';
import Contact from './pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'chronology', Component: Chronology },
      { path: 'fact-check', Component: FactCheckVault },
      { path: 'legacy', Component: Legacy },
      { path: 'media', Component: MediaCentre },
      { path: 'documents', Component: DocumentsLibrary },
      { path: 'contact', Component: Contact },
      {
        path: '*',
        Component: Home,
      },
    ],
  },
]);
