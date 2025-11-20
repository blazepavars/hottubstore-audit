import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';
import './Overview.css';

function Overview() {
  const { overview } = auditData;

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

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return '#ff6b6b';
      case 'excellent': return '#64ffda';
      case 'warning': return '#f59e0b';
      case 'poor': return '#ff6b6b';
      default: return '#8892b0';
    }
  };

  // Get severity badge class
  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'critical': return 'danger';
      case 'high': return 'warning';
      case 'medium': return 'info';
      default: return 'neutral';
    }
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-home"></i> Executive Overview</h2>
        <p className="section-description">
          High-level summary of audit findings and business impact
        </p>
      </div>

      {/* Period Comparison */}
      <div className="period-comparison">
        <div className="period-item">
          <div className="period-label">CURRENT PERIOD</div>
          <div className="period-date current">2025 Aug 1 – Oct 31</div>
        </div>
        <div className="period-separator">
          <i className="fas fa-exchange-alt"></i>
        </div>
        <div className="period-item">
          <div className="period-label">COMPARISON PERIOD</div>
          <div className="period-date comparison">2024 Aug 1 – Oct 31</div>
        </div>
      </div>

      {/* Critical Alert */}
      <div className="alert warning">
        <i className="fas fa-exclamation-triangle"></i>
        <div>
          <strong>Critical Finding:</strong> Organic traffic collapsed by <strong>72.5%</strong> while Direct traffic surged <strong>+35.9%</strong>. This indicates a technical SEO failure, not a brand issue. Estimated monthly revenue loss: <strong>CA$10.2K-14.8K</strong>.
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.revenue.status) }}>
            {overview.keyMetrics.revenue.value}
          </span>
          <span className="metric-label">
            Total Revenue
            <span style={{
              display: 'block',
              fontSize: '0.7rem',
              color: overview.keyMetrics.revenue.change < 0 ? '#ff6b6b' : '#64ffda'
            }}>
              {overview.keyMetrics.revenue.change > 0 ? '+' : ''}{overview.keyMetrics.revenue.change}% YoY
            </span>
          </span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.googleAdsROI.status) }}>
            {overview.keyMetrics.googleAdsROI.value}
          </span>
          <span className="metric-label">
            {overview.keyMetrics.googleAdsROI.label}
            <span style={{
              display: 'block',
              fontSize: '0.7rem',
              color: '#64ffda'
            }}>
              {overview.keyMetrics.googleAdsROI.change}% improvement
            </span>
          </span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.organicTraffic.status) }}>
            {overview.keyMetrics.organicTraffic.value}
          </span>
          <span className="metric-label">
            {overview.keyMetrics.organicTraffic.label}
            <span style={{ display: 'block', fontSize: '0.7rem', color: '#ff6b6b' }}>
              Organic Search
            </span>
          </span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.mobileSpeed.status) }}>
            {overview.keyMetrics.mobileSpeed.value}
          </span>
          <span className="metric-label">
            {overview.keyMetrics.mobileSpeed.label}
            <span style={{ display: 'block', fontSize: '0.7rem', color: '#f59e0b' }}>
              Mobile Score
            </span>
          </span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.siteHealth.status) }}>
            {overview.keyMetrics.siteHealth.value}%
          </span>
          <span className="metric-label">
            {overview.keyMetrics.siteHealth.label}
            <span style={{ display: 'block', fontSize: '0.7rem', color: '#f59e0b' }}>
              Site Audit
            </span>
          </span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: getStatusColor(overview.keyMetrics.technicalErrors.status) }}>
            {overview.keyMetrics.technicalErrors.value}
          </span>
          <span className="metric-label">
            {overview.keyMetrics.technicalErrors.label}
            <span style={{ display: 'block', fontSize: '0.7rem', color: '#f59e0b' }}>
              Need Fixing
            </span>
          </span>
        </div>
      </div>

      {/* Traffic Sources & Root Causes */}
      <div className="grid grid-2">
        <CollapsibleCard title="Traffic Sources" icon="fas fa-chart-pie">
          <div className="traffic-sources-container">
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={overview.trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={2}
                    dataKey="percentage"
                    nameKey="channel"
                  >
                    {overview.trafficSources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle.contentStyle}
                    itemStyle={tooltipStyle.itemStyle}
                    formatter={(value, name) => [`${value}%`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <div className="table-container">
                <table className="data-table" style={{ fontSize: '0.8rem' }}>
                  <thead>
                    <tr>
                      <th>Channel</th>
                      <th>Share</th>
                      <th>YoY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {overview.trafficSources.map((source, index) => (
                      <tr key={index}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '2px',
                              background: source.color
                            }}></span>
                            {source.channel}
                          </div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{source.percentage}%</td>
                        <td style={{ color: source.change >= 0 ? '#64ffda' : '#ff6b6b' }}>
                          {source.change >= 0 ? '+' : ''}{source.change}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </CollapsibleCard>

        <CollapsibleCard title="Root Causes Identified" icon="fas fa-exclamation-triangle">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {overview.rootCauses.map((cause, index) => (
              <div key={index} className="root-cause-item" style={{
                borderColor: cause.severity === 'critical' ? '#ff6b6b' : cause.severity === 'high' ? '#f59e0b' : '#0891b2'
              }}>
                <div className="root-cause-header">
                  <strong className="root-cause-title">{cause.title}</strong>
                  <span className={`badge ${getSeverityClass(cause.severity)}`} style={{ fontSize: '0.6rem' }}>
                    {cause.severity.toUpperCase()}
                  </span>
                </div>
                <p className="root-cause-desc">{cause.description}</p>
                <div className="root-cause-impact">
                  Impact: {cause.metric}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleCard>
      </div>

      {/* Strengths */}
      <CollapsibleCard title="What's Working Well" icon="fas fa-check-circle">
        <div className="grid grid-3">
          {overview.strengths.map((strength, index) => (
            <div key={index} className="strength-item">
              <div className="strength-header">
                <strong className="strength-title">{strength.title}</strong>
                <span className="strength-metric">{strength.metric}</span>
              </div>
              <p className="strength-desc">{strength.description}</p>
            </div>
          ))}
        </div>
      </CollapsibleCard>

      {/* Section Summaries */}
      <CollapsibleCard title="Section Summaries" icon="fas fa-list-check">
        <div className="grid grid-2">
          {/* SEO Summary */}
          <div className="section-summary-card">
            <div className="summary-header">
              <i className="fas fa-search" style={{ color: 'var(--thermal-cool)' }}></i>
              <h4 className="summary-title">SEO & Keywords</h4>
              <span className={`badge ${overview.sectionSummaries.seo.status === 'critical' ? 'danger' : 'warning'}`} style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>
                {overview.sectionSummaries.seo.status.toUpperCase()}
              </span>
            </div>
            <p className="summary-text">
              {overview.sectionSummaries.seo.summary}
            </p>
            <div className="summary-key">
              Key: {overview.sectionSummaries.seo.keyMetric}
            </div>
          </div>

          {/* Content Summary */}
          <div className="section-summary-card">
            <div className="summary-header">
              <i className="fas fa-file-alt" style={{ color: 'var(--thermal-cool)' }}></i>
              <h4 className="summary-title">Content</h4>
              <span className={`badge ${overview.sectionSummaries.content.status === 'warning' ? 'warning' : 'info'}`} style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>
                {overview.sectionSummaries.content.status.toUpperCase()}
              </span>
            </div>
            <p className="summary-text">
              {overview.sectionSummaries.content.summary}
            </p>
            <div className="summary-key">
              Key: {overview.sectionSummaries.content.keyMetric}
            </div>
          </div>

          {/* Technical Summary */}
          <div className="section-summary-card">
            <div className="summary-header">
              <i className="fas fa-cogs" style={{ color: 'var(--thermal-cool)' }}></i>
              <h4 className="summary-title">Technical SEO</h4>
              <span className={`badge ${overview.sectionSummaries.technical.status === 'warning' ? 'warning' : 'info'}`} style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>
                {overview.sectionSummaries.technical.status.toUpperCase()}
              </span>
            </div>
            <p className="summary-text">
              {overview.sectionSummaries.technical.summary}
            </p>
            <div className="summary-key">
              Key: {overview.sectionSummaries.technical.keyMetric}
            </div>
          </div>

          {/* Sitemap Summary */}
          <div className="section-summary-card">
            <div className="summary-header">
              <i className="fas fa-sitemap" style={{ color: 'var(--thermal-cool)' }}></i>
              <h4 className="summary-title">Sitemap</h4>
              <span className="badge success" style={{ marginLeft: 'auto', fontSize: '0.6rem' }}>
                {overview.sectionSummaries.sitemap.status.toUpperCase()}
              </span>
            </div>
            <p className="summary-text">
              {overview.sectionSummaries.sitemap.summary}
            </p>
            <div className="summary-key">
              Key: {overview.sectionSummaries.sitemap.keyMetric}
            </div>
          </div>
        </div>
      </CollapsibleCard>

      {/* Recovery Projection */}
      <CollapsibleCard title="Recovery Projection" icon="fas fa-chart-line">
        <div className="grid grid-3">
          <div className="metric">
            <span className="metric-value negative">
              CA${overview.recoveryProjection.monthlyLoss.min / 1000}K - {overview.recoveryProjection.monthlyLoss.max / 1000}K
            </span>
            <span className="metric-label">Est. Monthly Loss</span>
          </div>
          <div className="metric">
            <span className="metric-value positive">
              CA${overview.recoveryProjection.annualRecovery.min / 1000}K - {overview.recoveryProjection.annualRecovery.max / 1000}K
            </span>
            <span className="metric-label">Annual Recovery Potential</span>
          </div>
          <div className="metric">
            <span className="metric-value positive">
              {overview.recoveryProjection.expectedROI.min}% - {overview.recoveryProjection.expectedROI.max}%
            </span>
            <span className="metric-label">Expected ROI</span>
          </div>
        </div>
        <div className="alert info" style={{ marginTop: '1rem' }}>
          <i className="fas fa-info-circle"></i>
          <div>
            <strong>Strategic Insight:</strong> The contrast between Organic Search collapse (-72.5%) and Direct Traffic surge (+35.9%) indicates a technical SEO failure, not a brand issue. Fixing the 1,365 nofollow internal links should restore organic visibility.
          </div>
        </div>
      </CollapsibleCard>

      {/* Suggested Next Steps */}
      <CollapsibleCard title="Suggested Next Steps" icon="fas fa-lightbulb">
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Based on audit findings, here are recommended actions to consider:
        </p>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Priority</th>
                <th>Recommendation</th>
                <th>Potential Impact</th>
                <th>Effort</th>
              </tr>
            </thead>
            <tbody>
              {overview.priorityActions.map((action, index) => (
                <tr key={index}>
                  <td>
                    <span className={`badge ${action.priority === 1 ? 'danger' : action.priority === 2 ? 'warning' : 'info'}`}>
                      P{action.priority}
                    </span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{action.action}</td>
                  <td style={{ color: 'var(--thermal-cool)' }}>{action.impact}</td>
                  <td>
                    <span className={`badge ${action.effort === 'Low' ? 'success' : action.effort === 'Medium' ? 'info' : 'warning'}`}>
                      {action.effort}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>
    </div>
  );
}

export default Overview;
