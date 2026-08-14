import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AppRoutes } from './routes';
import { ScrollToTop, AgeVerificationModal } from './components';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AgeVerificationModal />
      <ScrollToTop />
      <AppRoutes />
      <Analytics />
    </BrowserRouter>
  );
};
