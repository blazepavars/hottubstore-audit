import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function Technical() {
  const { technicalSEO } = auditData;

  // Thermal Flow color palette
  const BREAKDOWN_COLORS = {
    healthy: '#64ffda',
    broken: '#ff6b6b',
    haveIssues: '#f59e0b',
    redirected: '#0891b2',
    blocked: '#8892b0'
  };

  // Custom tooltip style for dark theme
  const tooltipStyle = {
    contentStyle: {
      background: 'rgba(13, 21, 37, 0.95)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    },
    itemStyle: {
      color: '#a8b2d1',
      fontFamily: 'Manrope, sans-serif',
    },
  };

  // Prepare breakdown data for pie chart
  const breakdownData = [
    { name: 'Healthy', value: technicalSEO.siteHealth.breakdown.healthy, color: BREAKDOWN_COLORS.healthy },
    { name: 'Broken', value: technicalSEO.siteHealth.breakdown.broken, color: BREAKDOWN_COLORS.broken },
    { name: 'Have Issues', value: technicalSEO.siteHealth.breakdown.haveIssues, color: BREAKDOWN_COLORS.haveIssues },
    { name: 'Redirected', value: technicalSEO.siteHealth.breakdown.redirected, color: BREAKDOWN_COLORS.redirected },
    { name: 'Blocked', value: technicalSEO.siteHealth.breakdown.blocked, color: BREAKDOWN_COLORS.blocked }
  ];

  // Get health score color
  const getHealthColor = (score) => {
    if (score >= 80) return 'var(--thermal-cool)';
    if (score >= 60) return 'var(--thermal-warm)';
    return 'var(--thermal-hot)';
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-cogs"></i> Technical SEO Audit</h2>
        <p className="section-description">
          Comprehensive site audit identifying crawling, indexing, and technical issues
        </p>
      </div>

      {/* Site Health Score */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: '1.5rem',
        marginBottom: '1.5rem'
      }}>
        {/* Health Score Circle */}
        <div style={{
          background: 'var(--card-bg)',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid var(--card-border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            position: 'relative',
            width: '140px',
            height: '140px',
            marginBottom: '1rem'
          }}>
            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="var(--base-darker)"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={getHealthColor(technicalSEO.siteHealth.score)}
                strokeWidth="8"
                strokeDasharray={`${technicalSEO.siteHealth.score * 2.83} 283`}
                strokeLinecap="round"
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: getHealthColor(technicalSEO.siteHealth.score),
                lineHeight: 1
              }}>
                {technicalSEO.siteHealth.score}%
              </div>
            </div>
          </div>
          <div style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: '0.25rem'
          }}>
            Site Health
          </div>
          <div style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}>
            {technicalSEO.siteHealth.crawledPages.toLocaleString()} pages crawled
          </div>
        </div>

        {/* Crawled Pages Breakdown */}
        <div style={{
          background: 'var(--card-bg)',
          borderRadius: '16px',
          padding: '1.5rem',
          border: '1px solid var(--card-border)'
        }}>
          <h3 style={{
            margin: '0 0 1rem 0',
            fontSize: '1rem',
            color: 'var(--text-primary)',
            fontWeight: 600
          }}>
            <i className="fas fa-chart-pie" style={{ marginRight: '0.5rem', color: 'var(--thermal-cool)' }}></i>
            Crawled Pages Breakdown
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
            <div style={{ height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {breakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle.contentStyle}
                    itemStyle={tooltipStyle.itemStyle}
                    formatter={(value) => [value.toLocaleString(), 'Pages']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {breakdownData.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '2px',
                      background: item.color
                    }}></span>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Errors / Warnings / Notices KPIs */}
      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        <div className="metric">
          <span className="metric-value negative">{technicalSEO.totals.errors}</span>
          <span className="metric-label">Errors</span>
        </div>
        <div className="metric">
          <span className="metric-value warning">{technicalSEO.totals.warnings.toLocaleString()}</span>
          <span className="metric-label">Warnings</span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: 'var(--text-secondary)' }}>{technicalSEO.totals.notices.toLocaleString()}</span>
          <span className="metric-label">Notices</span>
        </div>
      </div>

      {/* Errors Section */}
      <CollapsibleCard title={`Errors (${technicalSEO.totals.errors})`} icon="fas fa-times-circle">
        <div className="table-container">
          <table className="data-table" style={{ fontSize: '0.85rem' }}>
            <thead>
              <tr>
                <th>Issue</th>
                <th style={{ textAlign: 'right' }}>Count</th>
              </tr>
            </thead>
            <tbody>
              {technicalSEO.errors.map((error, index) => (
                <tr key={index}>
                  <td>{error.issue}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--thermal-hot)' }}>
                    {error.count.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      {/* Warnings Section */}
      <CollapsibleCard title={`Warnings (${technicalSEO.totals.warnings.toLocaleString()})`} icon="fas fa-exclamation-triangle">
        <div className="table-container">
          <table className="data-table" style={{ fontSize: '0.85rem' }}>
            <thead>
              <tr>
                <th>Issue</th>
                <th style={{ textAlign: 'right' }}>Count</th>
              </tr>
            </thead>
            <tbody>
              {technicalSEO.warnings.map((warning, index) => (
                <tr key={index} className={warning.count >= 1000 ? 'highlight' : ''}>
                  <td>{warning.issue}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--thermal-warm)' }}>
                    {warning.count.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      {/* Notices Section */}
      <CollapsibleCard title={`Notices (${technicalSEO.totals.notices.toLocaleString()})`} icon="fas fa-info-circle" defaultOpen={false}>
        <div className="table-container">
          <table className="data-table" style={{ fontSize: '0.85rem' }}>
            <thead>
              <tr>
                <th>Issue</th>
                <th style={{ textAlign: 'right' }}>Count</th>
              </tr>
            </thead>
            <tbody>
              {technicalSEO.notices.map((notice, index) => (
                <tr key={index}>
                  <td>{notice.issue}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {notice.count.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      {/* Analysis */}
      <div className="alert error" style={{ marginTop: '1.5rem' }}>
        <i className="fas fa-exclamation-circle"></i>
        <div>
          <strong>Critical Issue:</strong> The 1,365 pages with nofollow internal links is the root cause of the organic traffic collapse. This blocks PageRank flow throughout the entire site, preventing pages from ranking properly.
        </div>
      </div>

      <div className="alert success">
        <i className="fas fa-tools"></i>
        <div>
          <strong>Priority Fix:</strong> Remove the nofollow attributes from internal links. This single fix will restore PageRank flow and should recover rankings within 4-8 weeks as Google re-crawls the site.
        </div>
      </div>

      {/* Source Documentation */}
      <CollapsibleCard title="Source Documentation" icon="fas fa-file-alt" defaultOpen={false}>
        <div className="file-links">
          <a href="/09-raw-data/site-audit/Site_Audit__Full_Report-hottubstore_ca-14th_Nov_2025.pdf" target="_blank" rel="noopener noreferrer" className="file-link">
            <i className="fas fa-file-pdf"></i>
            <span>Site Audit Full Report (Nov 14, 2025)</span>
          </a>
        </div>
      </CollapsibleCard>
    </div>
  );
}

export default Technical;
