import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function AIInsights() {
  const { aiInsights } = auditData;

  // Thermal Flow color palette
  const COLORS = ['#64ffda', '#0891b2', '#f59e0b', '#ff6b6b'];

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

  // Prepare data for pie chart
  const platformData = aiInsights.platforms.map(platform => ({
    name: platform.name,
    share: platform.share
  }));

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-robot"></i> AI Search Insights</h2>
        <p className="section-description">
          Traffic from AI-powered search platforms
        </p>
      </div>

      {/* Period Comparison */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        gap: '0',
        marginBottom: '1.5rem',
        position: 'relative'
      }}>
        <div style={{ textAlign: 'right', paddingRight: '1.5rem' }}>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--thermal-cool)',
            lineHeight: 1,
            fontFamily: 'DM Serif Display, serif'
          }}>
            2025
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Aug 1 – Oct 31
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 1rem' }}>
          <div style={{ width: '3px', height: '20px', background: 'linear-gradient(to bottom, transparent, var(--thermal-cool))' }} />
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--base-darker)',
            border: '3px solid var(--thermal-cool)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            color: 'var(--thermal-cool)',
            fontWeight: 700
          }}>
            vs
          </div>
          <div style={{ width: '3px', height: '20px', background: 'linear-gradient(to bottom, var(--thermal-cool), transparent)' }} />
        </div>

        <div style={{ textAlign: 'left', paddingLeft: '1.5rem' }}>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--text-muted)',
            lineHeight: 1,
            fontFamily: 'DM Serif Display, serif',
            opacity: 0.5
          }}>
            2024
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Aug 1 – Oct 31
          </div>
        </div>
      </div>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Emerging Channel:</strong> AI search platforms are a small but rapidly growing traffic source. Sessions grew from 3 to 90 YoY (+87). ChatGPT dominates with 93.3% share.
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-3">
        <div className="metric">
          <span className="metric-value">{aiInsights.totalSessions}</span>
          <span className="metric-label">Total Sessions</span>
          <div style={{ fontSize: '0.85rem', color: 'var(--thermal-cool)', fontWeight: 600, marginTop: '0.25rem' }}>
            +{aiInsights.sessionsChange}
          </div>
        </div>
        <div className="metric">
          <span className="metric-value">{aiInsights.engagedSessions}</span>
          <span className="metric-label">Engaged Sessions</span>
          <div style={{ fontSize: '0.85rem', color: 'var(--thermal-cool)', fontWeight: 600, marginTop: '0.25rem' }}>
            +{aiInsights.engagedSessionsChange}
          </div>
        </div>
        <div className="metric">
          <span className="metric-value">{aiInsights.sessionKeyEventRate}</span>
          <span className="metric-label">Key Event Rate</span>
        </div>
      </div>

      {/* Platform Distribution */}
      <CollapsibleCard title="Top AI Platforms" icon="fas fa-chart-pie">
        <div className="grid grid-2">
          <div className="chart-container" style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="share"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle.contentStyle}
                  labelStyle={tooltipStyle.labelStyle}
                  itemStyle={tooltipStyle.itemStyle}
                  formatter={(value) => [`${value}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {aiInsights.platforms.map((platform, index) => (
                    <tr key={index}>
                      <td><strong>{platform.name}</strong></td>
                      <td>
                        <span className={`badge ${index === 0 ? 'success' : 'neutral'}`}>
                          {platform.share}%
                        </span>
                        {platform.sessionsChange && (
                          <small style={{ marginLeft: '0.5rem', color: 'var(--thermal-cool)' }}>
                            +{platform.sessionsChange}
                          </small>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </CollapsibleCard>

      {/* Source Breakdown */}
      <CollapsibleCard title="AI Session Source Breakdown" icon="fas fa-list-alt">
        <div style={{ display: 'grid', gap: '1rem' }}>
          {aiInsights.sourceBreakdown.map((source, index) => (
            <div key={index} style={{
              background: 'var(--base-darker)',
              borderRadius: '12px',
              padding: '1rem',
              border: '1px solid var(--card-border)'
            }}>
              <div style={{
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
                fontSize: '0.95rem'
              }}>
                {source.name}
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Users</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{source.users}</div>
                  {source.usersChange !== null && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--thermal-cool)', fontWeight: 600 }}>
                      +{source.usersChange}
                    </div>
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Engagement</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{source.engagementRate}</div>
                  {source.engagementChange !== null && (
                    <div style={{
                      fontSize: '0.8rem',
                      color: source.engagementChange > 0 ? 'var(--thermal-cool)' : 'var(--thermal-hot)',
                      fontWeight: 600
                    }}>
                      {source.engagementChange > 0 ? '+' : ''}{source.engagementChange}%
                    </div>
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Sessions</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{source.sessions}</div>
                  {source.sessionsChange !== null && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--thermal-cool)', fontWeight: 600 }}>
                      +{source.sessionsChange}
                    </div>
                  )}
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Key Events</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{source.keyEvents}</div>
                  {source.keyEventsChange !== null && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--thermal-cool)', fontWeight: 600 }}>
                      +{source.keyEventsChange}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CollapsibleCard>

      <div className="alert success">
        <i className="fas fa-rocket"></i>
        <div>
          <strong>Growth Opportunity:</strong> AI traffic grew 30x YoY (3 → 90 sessions). Optimize product content for AI citation to capture this emerging channel as it scales.
        </div>
      </div>
    </div>
  );
}

export default AIInsights;
