import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          padding: '40px',
          textAlign: 'center',
          background: '#f3f3f3',
        }}>
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '8px',
            maxWidth: '600px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}>
            <h1 style={{ color: '#c42b1c', marginBottom: '16px' }}>
              Something went wrong
            </h1>
            <p style={{ color: '#605e5c', marginBottom: '24px' }}>
              The application encountered an unexpected error. Please restart the application.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: '#0067c0',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '4px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reload Application
            </button>
            {this.state.error && (
              <details style={{ marginTop: '24px', textAlign: 'left' }}>
                <summary style={{ cursor: 'pointer', color: '#605e5c' }}>
                  Error details
                </summary>
                <pre style={{
                  marginTop: '12px',
                  padding: '16px',
                  background: '#f8f8f8',
                  borderRadius: '4px',
                  fontSize: '12px',
                  overflow: 'auto',
                }}>
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
