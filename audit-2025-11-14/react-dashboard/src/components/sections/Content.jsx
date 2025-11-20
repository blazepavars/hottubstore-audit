import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function Content() {
  const { blogPerformance, siteStructure } = auditData;
  const [filterBucket, setFilterBucket] = useState('all');

  // Custom tooltip style for dark theme
  const tooltipStyle = {
    contentStyle: {
      background: 'rgba(13, 21, 37, 0.95)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    },
    labelStyle: {
      color: '#e6f1ff',
      fontWeight: 600,
      fontFamily: 'Manrope, sans-serif',
    },
    itemStyle: {
      color: '#a8b2d1',
      fontFamily: 'Manrope, sans-serif',
    },
  };

  // Blog status distribution for pie chart
  const statusData = [
    { name: 'Top', value: blogPerformance.stats.topPerformers, color: '#64ffda' },
    { name: 'Middle', value: blogPerformance.stats.middlePerformers, color: '#f59e0b' },
    { name: 'Low', value: blogPerformance.stats.lowPerformers, color: '#ff6b6b' }
  ];

  // Filter posts
  const filteredPosts = filterBucket === 'all'
    ? blogPerformance.posts
    : blogPerformance.posts.filter(p => p.bucket === filterBucket);

  // Get action color
  const getActionColor = (action) => {
    if (action === 'Keep') return 'success';
    if (action === 'Improve') return 'warning';
    if (action.includes('Rewrite')) return 'error';
    return 'neutral';
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    if (priority === 'High') return 'error';
    if (priority === 'Medium') return 'warning';
    return 'neutral';
  };

  // Count actions
  const actionCounts = {
    keep: blogPerformance.posts.filter(p => p.action === 'Keep').length,
    improve: blogPerformance.posts.filter(p => p.action === 'Improve').length,
    rewrite: blogPerformance.posts.filter(p => p.action.includes('Rewrite')).length
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-pencil-alt"></i> Content Performance</h2>
        <p className="section-description">
          Blog content audit with SEMrush data and optimization recommendations
        </p>
      </div>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Content Strategy:</strong> {blogPerformance.stats.totalPosts} blog posts audited.
          {' '}{blogPerformance.stats.topPerformers} top performers to keep,
          {' '}{actionCounts.improve} need improvement,
          {' '}{actionCounts.rewrite} require rewrites.
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-4">
        <div className="metric">
          <span className="metric-value">{blogPerformance.stats.totalPosts}</span>
          <span className="metric-label">Total Posts</span>
        </div>
        <div className="metric">
          <span className="metric-value positive">{blogPerformance.stats.topPerformers}</span>
          <span className="metric-label">Top Performers</span>
        </div>
        <div className="metric">
          <span className="metric-value warning">{blogPerformance.stats.middlePerformers}</span>
          <span className="metric-label">Middle Tier</span>
        </div>
        <div className="metric">
          <span className="metric-value negative">{blogPerformance.stats.lowPerformers}</span>
          <span className="metric-label">Low Performers</span>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Pie Chart */}
        <CollapsibleCard title="Performance Distribution" icon="fas fa-chart-pie">
          <div className="chart-container" style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={false}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle.contentStyle}
                  labelStyle={tooltipStyle.labelStyle}
                  itemStyle={tooltipStyle.itemStyle}
                />
                <Legend wrapperStyle={{ fontFamily: 'Manrope, sans-serif', color: '#a8b2d1' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CollapsibleCard>

        {/* Site Structure */}
        <CollapsibleCard title="Site Content Breakdown" icon="fas fa-sitemap">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Content Type</th>
                  <th>Count</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {siteStructure.pageDistribution.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.category}</strong></td>
                    <td>{item.count.toLocaleString()}</td>
                    <td>{item.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>
      </div>

      {/* Full Blog Audit Table */}
      <CollapsibleCard title="Blog Audit Details" icon="fas fa-table">
        {/* Filter Buttons */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '1rem',
          flexWrap: 'wrap'
        }}>
          {['all', 'Top', 'Middle', 'Low'].map(bucket => (
            <button
              key={bucket}
              onClick={() => setFilterBucket(bucket)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: filterBucket === bucket ? '2px solid var(--thermal-cool)' : '1px solid var(--card-border)',
                background: filterBucket === bucket ? 'rgba(100, 255, 218, 0.1)' : 'var(--base-darker)',
                color: filterBucket === bucket ? 'var(--thermal-cool)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              {bucket === 'all' ? 'All Posts' : bucket}
              <span style={{ marginLeft: '0.5rem', opacity: 0.7 }}>
                ({bucket === 'all'
                  ? blogPerformance.posts.length
                  : blogPerformance.posts.filter(p => p.bucket === bucket).length})
              </span>
            </button>
          ))}
        </div>

        <div className="table-container" style={{ maxHeight: '600px', overflowY: 'auto' }}>
          <table className="data-table" style={{ fontSize: '0.8rem' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'var(--base-darker)', zIndex: 10 }}>
              <tr>
                <th style={{ minWidth: '200px' }}>Title</th>
                <th>Traffic</th>
                <th>Keywords</th>
                <th>Top Keyword</th>
                <th>Position</th>
                <th>Quality</th>
                <th>Action</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post, index) => (
                <tr key={index}>
                  <td>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                        fontWeight: 500
                      }}
                    >
                      {post.title}
                    </a>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {post.theme} • {post.published}
                    </div>
                  </td>
                  <td style={{
                    fontWeight: 600,
                    color: post.traffic > 0 ? 'var(--thermal-cool)' : 'var(--text-muted)'
                  }}>
                    {post.traffic}
                  </td>
                  <td>{post.keywords}</td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {post.topKeyword}
                  </td>
                  <td>
                    {post.position ? (
                      <span className={`badge ${post.position <= 10 ? 'success' : post.position <= 30 ? 'warning' : 'error'}`} style={{ fontSize: '0.7rem' }}>
                        #{post.position}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          style={{
                            color: i < post.quality ? 'var(--thermal-cool)' : 'var(--text-muted)',
                            fontSize: '0.6rem'
                          }}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${getActionColor(post.action)}`} style={{ fontSize: '0.7rem' }}>
                      {post.action}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getPriorityColor(post.priority)}`} style={{ fontSize: '0.7rem' }}>
                      {post.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      {/* High Priority Actions */}
      <CollapsibleCard title="High Priority Actions" icon="fas fa-exclamation-triangle">
        {/* Rewrites Section */}
        {blogPerformance.posts.filter(p => p.priority === 'High' && p.action.includes('Rewrite')).length > 0 && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem'
            }}>
              <span style={{
                background: 'var(--thermal-hot)',
                color: 'var(--base-darker)',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}>
                Rewrite
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                High-effort, high-value topics
              </span>
            </div>
            <div className="table-container">
              <table className="data-table" style={{ fontSize: '0.8rem' }}>
                <thead>
                  <tr>
                    <th style={{ minWidth: '180px' }}>Post</th>
                    <th>Target Keyword</th>
                    <th>Issue</th>
                  </tr>
                </thead>
                <tbody>
                  {blogPerformance.posts
                    .filter(p => p.priority === 'High' && p.action.includes('Rewrite'))
                    .map((post, index) => (
                      <tr key={index}>
                        <td>
                          <a href={post.url} target="_blank" rel="noopener noreferrer" style={{
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            fontWeight: 500
                          }}>
                            {post.title}
                          </a>
                        </td>
                        <td style={{ color: 'var(--thermal-cool)', fontWeight: 600 }}>
                          {post.topKeyword}
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>
                          {post.notes}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Improve Section */}
        {blogPerformance.posts.filter(p => p.priority === 'High' && p.action === 'Improve').length > 0 && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem'
            }}>
              <span style={{
                background: 'var(--thermal-warm)',
                color: 'var(--base-darker)',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.7rem',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}>
                Improve
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Quick wins with existing rankings
              </span>
            </div>
            <div className="table-container">
              <table className="data-table" style={{ fontSize: '0.8rem' }}>
                <thead>
                  <tr>
                    <th style={{ minWidth: '180px' }}>Post</th>
                    <th>Position</th>
                    <th>Target Keyword</th>
                    <th>Action Needed</th>
                  </tr>
                </thead>
                <tbody>
                  {blogPerformance.posts
                    .filter(p => p.priority === 'High' && p.action === 'Improve')
                    .map((post, index) => (
                      <tr key={index}>
                        <td>
                          <a href={post.url} target="_blank" rel="noopener noreferrer" style={{
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            fontWeight: 500
                          }}>
                            {post.title}
                          </a>
                        </td>
                        <td>
                          {post.position ? (
                            <span className={`badge ${post.position <= 10 ? 'success' : post.position <= 30 ? 'warning' : 'error'}`} style={{ fontSize: '0.7rem' }}>
                              #{post.position}
                            </span>
                          ) : '—'}
                        </td>
                        <td style={{ color: 'var(--thermal-cool)', fontWeight: 600 }}>
                          {post.topKeyword}
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>
                          {post.notes}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </CollapsibleCard>

      {/* Summary */}
      <div className="alert success">
        <i className="fas fa-bullseye"></i>
        <div>
          <strong>Quick Wins:</strong> Focus on the {actionCounts.improve} "Improve" posts first - they have rankings but need optimization.
          The {actionCounts.rewrite} rewrites are higher effort but target high-value topics like water chemistry and covers.
        </div>
      </div>
    </div>
  );
}

export default Content;
