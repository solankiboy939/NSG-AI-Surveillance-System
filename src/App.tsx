import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Threats from './components/Threats';
import Watchlist from './components/Watchlist';
import Analytics from './components/Analytics';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'threats':
        return <Threats />;
      case 'watchlist':
        return <Watchlist />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
