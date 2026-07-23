import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          backgroundColor: '#FFF5F5',
          color: '#C53030',
          border: '1px solid #FEB2B2',
          borderRadius: '8px',
          margin: '40px auto',
          maxWidth: '600px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ marginBottom: '10px', fontSize: '1.5rem', fontWeight: 600 }}>Bir Şeyler Yanlış Gitti</h2>
          <p style={{ marginBottom: '15px', fontSize: '0.95rem', color: '#742A2A' }}>
            Uygulama çalıştırılırken bir çalışma zamanı hatası oluştu:
          </p>
          <pre style={{
            backgroundColor: '#FFFFFF',
            padding: '16px',
            borderRadius: '6px',
            border: '1px solid #FED7D7',
            overflowX: 'auto',
            fontFamily: 'monospace',
            fontSize: '0.85rem',
            marginBottom: '20px'
          }}>
            {this.state.error?.stack || this.state.error?.toString()}
          </pre>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#C53030',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Yerel Depolamayı Temizle ve Yenile
            </button>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '10px 20px',
                backgroundColor: '#E2E8F0',
                color: '#4A5568',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Yeniden Dene
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
