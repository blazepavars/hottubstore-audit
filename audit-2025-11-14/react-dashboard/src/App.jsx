import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Overview from './components/sections/Overview';
import Reports from './components/sections/Reports';
import GoogleAds from './components/sections/GoogleAds';
import SEOAnalysis from './components/sections/SEOAnalysis';
import AIInsights from './components/sections/AIInsights';
import Content from './components/sections/Content';
import Sitemap from './components/sections/Sitemap';
import PageSpeed from './components/sections/PageSpeed';
import Technical from './components/sections/Technical';
import ActionPlan from './components/sections/ActionPlan';

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'reports':
        return <Reports />;
      case 'google-ads':
        return <GoogleAds />;
      case 'seo-analysis':
        return <SEOAnalysis />;
      case 'ai-insights':
        return <AIInsights />;
      case 'content':
        return <Content />;
      case 'sitemap':
        return <Sitemap />;
      case 'page-speed':
        return <PageSpeed />;
      case 'technical':
        return <Technical />;
      case 'action-plan':
        return <ActionPlan />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="App">
      <Header />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="main-content">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
