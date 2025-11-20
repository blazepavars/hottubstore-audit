import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function Sitemap() {
  const { sitemap } = auditData;

  // Thermal Flow color palette
  const COLORS = ['#64ffda', '#0891b2', '#f59e0b', '#8892b0'];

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

  // Prepare data for pie chart
  const distributionData = sitemap.pageDistribution.map(item => ({
    name: item.type,
    value: item.count
  }));

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-sitemap"></i> Sitemap Analysis</h2>
        <p className="section-description">
          Site architecture overview with {sitemap.summary.totalPages.toLocaleString()} indexed pages
        </p>
      </div>

      <div className="alert success">
        <i className="fas fa-check-circle"></i>
        <div>
          <strong>Well-Structured Site:</strong> HotTubStore.ca has excellent URL structure and comprehensive product coverage with 1,024 products, 31 videos, and 27,637 optimized images supporting the e-commerce platform.
        </div>
      </div>

      {/* Visual Sitemap */}
      <CollapsibleCard title="Visual Sitemap" icon="fas fa-project-diagram">
        <div style={{
          width: '100%',
          borderRadius: '8px',
          overflow: 'hidden',
          background: 'var(--base-darker)'
        }}>
          <iframe
            style={{
              border: '1px solid rgba(100, 255, 218, 0.2)',
              borderRadius: '8px',
              width: '100%',
              height: '500px'
            }}
            src="https://embed.figma.com/board/GFAsF5YVp5XUX2lUcnn8Bj/Fix-My-Hot-Tub-Sitemap?node-id=0-1&embed-host=share"
            allowFullScreen
          ></iframe>
        </div>
      </CollapsibleCard>

      {/* Summary KPIs */}
      <div className="grid grid-4">
        <div className="metric">
          <span className="metric-value positive">{sitemap.summary.totalPages.toLocaleString()}</span>
          <span className="metric-label">Total Pages</span>
        </div>
        <div className="metric">
          <span className="metric-value">{sitemap.pageDistribution[0].count.toLocaleString()}</span>
          <span className="metric-label">Products</span>
        </div>
        <div className="metric">
          <span className="metric-value">{sitemap.multimedia.videos.count}</span>
          <span className="metric-label">Videos</span>
        </div>
        <div className="metric">
          <span className="metric-value">{sitemap.multimedia.images.count.toLocaleString()}</span>
          <span className="metric-label">Images</span>
        </div>
      </div>

      {/* Page Distribution */}
      <div className="grid grid-2">
        <CollapsibleCard title="Page Distribution" icon="fas fa-chart-pie">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
            <div>
              <div className="table-container">
                <table className="data-table" style={{ fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Count</th>
                      <th>Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sitemap.pageDistribution.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '2px',
                              background: COLORS[index % COLORS.length]
                            }}></span>
                            {item.type}
                          </div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{item.count.toLocaleString()}</td>
                        <td>{item.percentage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </CollapsibleCard>

        {/* URL Structure */}
        <CollapsibleCard title="URL Structure" icon="fas fa-link">
          <div style={{ marginBottom: '1rem' }}>
            <span className="badge success" style={{ fontSize: '0.8rem' }}>
              <i className="fas fa-check"></i> {sitemap.technicalSEO.urlStructure}
            </span>
          </div>
          <div className="table-container">
            <table className="data-table" style={{ fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Pattern</th>
                </tr>
              </thead>
              <tbody>
                {sitemap.technicalSEO.urlPatterns.map((item, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600 }}>{item.type}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--thermal-cool)' }}>
                      {item.pattern}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>
      </div>

      {/* Content Categories */}
      <CollapsibleCard title="Content Categories" icon="fas fa-folder-tree">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {sitemap.contentCategories.map((category, index) => (
            <div key={index} style={{
              background: 'var(--base-darker)',
              borderRadius: '12px',
              padding: '1.25rem',
              border: '1px solid var(--card-border)'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.75rem'
              }}>
                <h4 style={{
                  margin: 0,
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}>
                  {category.name}
                </h4>
                <span className={`badge ${category.focus === 'Primary' ? 'success' : category.focus === 'Secondary' ? 'info' : 'neutral'}`} style={{ fontSize: '0.65rem' }}>
                  {category.focus}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {category.items.map((item, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.7rem',
                    padding: '0.25rem 0.5rem',
                    background: 'var(--surface-glass)',
                    borderRadius: '4px',
                    color: 'var(--text-secondary)'
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CollapsibleCard>

      {/* Multimedia & Brand Partnerships */}
      <div className="grid grid-2">
        <CollapsibleCard title="Multimedia Content" icon="fas fa-photo-video">
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              <i className="fas fa-video" style={{ marginRight: '0.5rem', color: 'var(--thermal-cool)' }}></i>
              Videos ({sitemap.multimedia.videos.count})
            </h4>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Duration: {sitemap.multimedia.videos.durationRange} | Platform: {sitemap.multimedia.videos.platform}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {sitemap.multimedia.videos.focus.map((item, idx) => (
                <span key={idx} style={{
                  fontSize: '0.7rem',
                  padding: '0.25rem 0.5rem',
                  background: 'rgba(100, 255, 218, 0.1)',
                  borderRadius: '4px',
                  color: 'var(--thermal-cool)'
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              <i className="fas fa-image" style={{ marginRight: '0.5rem', color: 'var(--thermal-cool)' }}></i>
              Images ({sitemap.multimedia.images.count.toLocaleString()})
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {sitemap.multimedia.images.features.map((item, idx) => (
                <span key={idx} style={{
                  fontSize: '0.7rem',
                  padding: '0.25rem 0.5rem',
                  background: 'var(--surface-glass)',
                  borderRadius: '4px',
                  color: 'var(--text-secondary)'
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </CollapsibleCard>

        <CollapsibleCard title="Brand Partnerships" icon="fas fa-handshake">
          <div className="table-container">
            <table className="data-table" style={{ fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>Focus</th>
                </tr>
              </thead>
              <tbody>
                {sitemap.brandPartnerships.map((brand, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600, color: 'var(--thermal-cool)' }}>{brand.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{brand.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>
      </div>

      {/* Strengths & Opportunities */}
      <div className="grid grid-2">
        <CollapsibleCard title="SEO Strengths" icon="fas fa-check-circle">
          <ul className="findings-list">
            {sitemap.strengths.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </CollapsibleCard>

        <CollapsibleCard title="Optimization Opportunities" icon="fas fa-lightbulb">
          <ul className="findings-list">
            {sitemap.opportunities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </CollapsibleCard>
      </div>

      {/* Sitemap Files */}
      <CollapsibleCard title="Sitemap Files" icon="fas fa-file-code" defaultOpen={false}>
        <div className="file-links">
          {sitemap.sitemapFiles.map((file, index) => (
            <a
              key={index}
              href={file.path}
              target="_blank"
              rel="noopener noreferrer"
              className="file-link"
              download={file.file.endsWith('.txt') ? file.file : undefined}
            >
              <i className={`fas ${file.file.endsWith('.xml') ? 'fa-file-code' : 'fa-file-alt'}`}></i>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{file.name}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{file.content}</div>
              </div>
            </a>
          ))}
        </div>
      </CollapsibleCard>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Update Frequency:</strong> {sitemap.technicalSEO.updateFrequency}. Last site update: {sitemap.summary.lastUpdate}.
        </div>
      </div>
    </div>
  );
}

export default Sitemap;
