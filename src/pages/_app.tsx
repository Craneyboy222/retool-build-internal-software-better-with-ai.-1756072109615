import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { ReactNode } from 'react';
import { ErrorBoundary } from '../components/ErrorBoundary';

function MyApp({ Component, pageProps }: AppProps): ReactNode {
  return (
    <ErrorBoundary>
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}

export default MyApp;