import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-logos">
        <img
          src="/assets/images/ohsgloballogo.png"
          alt="OHS Global"
          className="logo"
        />
        <div className="header-content">
          <h1>
            <i className="fas fa-chart-line"></i> HotTubStore.ca Site Audit
          </h1>
          <p className="subtitle">
            Comprehensive Analysis & Recovery Strategy - November 14, 2025
          </p>
        </div>
        <img
          src="/assets/images/hts-logo.svg"
          alt="Hot Tub Store"
          className="logo"
        />
      </div>
    </header>
  );
}

export default Header;
