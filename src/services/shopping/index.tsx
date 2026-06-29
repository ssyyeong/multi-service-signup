import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { shoppingConfig } from './config';
import { themeMap } from '../../styles/theme';
import { SignupPage } from '../../features/signup/SignupPage';
import { GlobalStyle } from '../../styles/GlobalStyle';

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import('../../mocks/browser');
    return worker.start({ onUnhandledRequest: 'bypass' });
  }
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ThemeProvider theme={themeMap[shoppingConfig.theme]}>
        <GlobalStyle />
        <SignupPage config={shoppingConfig} />
      </ThemeProvider>
    </React.StrictMode>
  );
});
