import { useState } from 'react';
import './CollapsibleCard.css';

function CollapsibleCard({ title, icon, children, defaultOpen = true, className = '' }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`collapsible-card ${className} ${isOpen ? 'open' : 'closed'}`}>
      <button
        className="collapsible-header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="collapsible-title">
          {icon && <i className={icon}></i>}
          <h3>{title}</h3>
        </div>
        <i className={`fas fa-chevron-down collapsible-icon ${isOpen ? 'rotated' : ''}`}></i>
      </button>
      <div className={`collapsible-content ${isOpen ? 'expanded' : 'collapsed'}`}>
        <div className="collapsible-inner">
          {children}
        </div>
      </div>
    </div>
  );
}

export default CollapsibleCard;
