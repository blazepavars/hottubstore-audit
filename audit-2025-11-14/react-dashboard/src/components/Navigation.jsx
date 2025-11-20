import { useState } from 'react';
import './Navigation.css';

function Navigation({ activeSection, setActiveSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', icon: 'fa-home', label: 'Overview' },
    { id: 'reports', icon: 'fa-file-pdf', label: 'Reports' },
    { id: 'google-ads', icon: 'fa-ad', label: 'Google Ads' },
    { id: 'seo-analysis', icon: 'fa-search', label: 'SEO & Keywords' },
    { id: 'ai-insights', icon: 'fa-robot', label: 'AI Insights' },
    { id: 'content', icon: 'fa-pencil-alt', label: 'Content' },
    { id: 'sitemap', icon: 'fa-sitemap', label: 'Sitemap' },
    { id: 'page-speed', icon: 'fa-tachometer-alt', label: 'Page Speed' },
    { id: 'technical', icon: 'fa-cogs', label: 'Technical' },
    { id: 'action-plan', icon: 'fa-tasks', label: 'Action Plan' }
  ];

  const handleClick = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="nav">
      <div className="nav-container">
        <div className="mobile-header">
          <span className="mobile-title">Menu</span>
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
        <ul className={`nav-list ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleClick(item.id)}
              >
                <i className={`fas ${item.icon}`}></i> {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
