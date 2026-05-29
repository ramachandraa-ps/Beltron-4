class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 bg-white rounded shadow-lg max-w-md">
            <div className="icon-circle-alert text-4xl text-red-500 mb-4 mx-auto"></div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">System Error</h1>
            <p className="text-gray-600 mb-6">We encountered an unexpected error while loading the portal.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary w-full"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [fontSize, setFontSize] = React.useState('normal');
  const [highContrast, setHighContrast] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.style.fontSize = fontSize === 'large' ? '18px' : fontSize === 'small' ? '14px' : '16px';
  }, [fontSize]);

  React.useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  return (
    <div className="flex flex-col min-h-screen" data-name="app" data-file="app.js">
      <Header 
        fontSize={fontSize} 
        setFontSize={setFontSize} 
        highContrast={highContrast} 
        setHighContrast={setHighContrast} 
      />
      
      <main className="flex-grow">
        <HeroSearch />
        <Authorities />
        <Services />
        <ImpactMetrics />
        <DynamicSections />
      </main>

      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);