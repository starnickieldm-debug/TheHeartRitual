import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';
import { SanityDataProvider } from './sanity/SanityDataContext';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Crash Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: 40,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            color: '#38261D',
            background: '#F5EFE6',
            minHeight: '100vh',
          }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 'bold' }}>Error rendering The Heart Ritual:</h2>
          <pre
            style={{
              background: '#FFFDF9',
              padding: 20,
              borderRadius: 12,
              marginTop: 16,
              border: '1px solid #D9C8B4',
              whiteSpace: 'pre-wrap',
            }}
          >
            {String(this.state.error?.stack || this.state.error)}
          </pre>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            style={{
              marginTop: 20,
              padding: '10px 20px',
              background: '#8E572A',
              color: '#FFFDF9',
              border: 'none',
              borderRadius: 9999,
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Reset Settings & Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <SanityDataProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </SanityDataProvider>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  </React.StrictMode>
);
