import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function SEOAnalysis() {
  const { seo } = auditData;

  // Thermal Flow color palette
  const TRAFFIC_SOURCE_COLORS = ['#64ffda', '#0891b2', '#ff6b6b', '#f59e0b', '#8892b0'];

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

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-search"></i> SEO & Keywords</h2>
        <p className="section-description">
          Organic search performance, keyword rankings, and competitive landscape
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

      <div className="alert warning">
        <i className="fas fa-exclamation-triangle"></i>
        <div>
          <strong>Traffic Crisis:</strong> Organic search traffic comprises only 10.8% of total traffic (1,786 visits), down 72.5% from historical norms. Direct traffic (+35.9%) is compensating for this collapse.
        </div>
      </div>

      <div className="grid grid-3">
        <div className="metric">
          <span className="metric-value">{seo.organicPerformance.traffic}</span>
          <span className="metric-label">Organic Traffic</span>
        </div>
        <div className="metric">
          <span className="metric-value negative">{seo.organicPerformance.trafficChange}</span>
          <span className="metric-label">YoY Change</span>
        </div>
        <div className="metric">
          <span className="metric-value">{seo.organicPerformance.keywords.toLocaleString()}</span>
          <span className="metric-label">Ranking Keywords</span>
        </div>
      </div>

      <div className="grid grid-2">
        <CollapsibleCard title="Traffic Analytics (GSC)" icon="fas fa-chart-line">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Value</th>
                  <th>Change</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {seo.trafficAnalytics.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.metric}</strong></td>
                    <td>{item.value}</td>
                    <td style={{ color: item.color }}>{item.change}</td>
                    <td>
                      <span className={`badge ${item.status}`}>{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>

        <CollapsibleCard title="Traffic Sources Distribution" icon="fas fa-chart-pie">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={seo.trafficSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="visits"
                  label={({ channel, percentage }) => `${channel}: ${percentage}%`}
                  labelLine={false}
                >
                  {seo.trafficSources.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.critical ? '#ff6b6b' : TRAFFIC_SOURCE_COLORS[index % TRAFFIC_SOURCE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle.contentStyle}
                  labelStyle={tooltipStyle.labelStyle}
                  itemStyle={tooltipStyle.itemStyle}
                  formatter={(value, name, props) => [`${value.toLocaleString()} visits (${props.payload.percentage}%)`, props.payload.channel]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CollapsibleCard>
      </div>

      <CollapsibleCard title="Top Queries (GSC Data)" icon="fas fa-trophy">
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Aug 1 - Oct 31, 2025 vs same period 2024. Position change: negative = improved (moved up).
        </p>
        <div className="table-container" style={{ maxHeight: '500px', overflowY: 'auto' }}>
          <table className="data-table" style={{ fontSize: '0.8rem' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'var(--base-darker)', zIndex: 10 }}>
              <tr>
                <th style={{ minWidth: '180px' }}>Query</th>
                <th>Clicks</th>
                <th>Impressions</th>
                <th>CTR</th>
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              {seo.topQueries.map((q, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: 500 }}>{q.query}</td>
                  <td>
                    <div>{q.clicks}</div>
                    <small style={{
                      color: q.clicksChange > 0 ? 'var(--thermal-cool)' : q.clicksChange < 0 ? 'var(--thermal-hot)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {q.clicksChange > 0 ? '+' : ''}{q.clicksChange}
                    </small>
                  </td>
                  <td>
                    <div>{q.impressions}</div>
                    <small style={{
                      color: q.impressionsChange > 0 ? 'var(--thermal-cool)' : q.impressionsChange < 0 ? 'var(--thermal-hot)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {q.impressionsChange > 0 ? '+' : ''}{q.impressionsChange.toLocaleString()}
                    </small>
                  </td>
                  <td>
                    <div>{q.ctr}</div>
                    <small style={{
                      color: q.ctrChange > 0 ? 'var(--thermal-cool)' : q.ctrChange < 0 ? 'var(--thermal-hot)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {q.ctrChange > 0 ? '+' : ''}{q.ctrChange}%
                    </small>
                  </td>
                  <td>
                    <div>
                      <span className={`badge ${q.position < 5 ? 'success' : q.position < 10 ? 'info' : q.position < 20 ? 'warning' : 'error'}`} style={{ fontSize: '0.7rem' }}>
                        #{q.position.toFixed(1)}
                      </span>
                    </div>
                    <small style={{
                      color: q.positionChange < 0 ? 'var(--thermal-cool)' : q.positionChange > 0 ? 'var(--thermal-hot)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {q.positionChange > 0 ? '+' : ''}{q.positionChange.toFixed(2)}
                    </small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      <CollapsibleCard title="Traffic by Country (October 2025)" icon="fas fa-globe">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Country</th>
                <th>Share</th>
                <th>Visits</th>
                <th>Desktop</th>
                <th>Mobile</th>
              </tr>
            </thead>
            <tbody>
              {seo.trafficByCountry.map((item, index) => (
                <tr key={index}>
                  <td><strong>{item.country}</strong></td>
                  <td>
                    <span className={`badge ${index === 0 ? 'success' : 'neutral'}`}>
                      {item.percentage}%
                    </span>
                  </td>
                  <td>{item.visits}</td>
                  <td>{item.desktop}</td>
                  <td>{item.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      <div className="grid grid-2">
        <CollapsibleCard title="Traffic Quality & Engagement" icon="fas fa-users">
          <div className="grid grid-3" style={{ marginBottom: '1rem' }}>
            <div className="metric">
              <span className="metric-value">{seo.trafficQuality.avgVisitDuration}</span>
              <span className="metric-label">Avg. Visit Duration</span>
            </div>
            <div className="metric">
              <span className="metric-value">{seo.trafficQuality.bounceRate}%</span>
              <span className="metric-label">Bounce Rate</span>
            </div>
            <div className="metric">
              <span className="metric-value">{seo.trafficQuality.pagesPerVisit}</span>
              <span className="metric-label">Pages / Visit</span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            <div style={{
              flex: 1,
              background: 'rgba(100, 255, 218, 0.1)',
              borderRadius: '8px',
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--thermal-cool)' }}>
                {seo.trafficQuality.nonBranded}%
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Non-Branded
              </div>
            </div>
            <div style={{
              flex: 1,
              background: 'rgba(168, 178, 209, 0.1)',
              borderRadius: '8px',
              padding: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                {seo.trafficQuality.branded}%
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Branded
              </div>
            </div>
          </div>
        </CollapsibleCard>

        <CollapsibleCard title="Top Competitors" icon="fas fa-user-shield">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Competitor</th>
                  <th>Common KWs</th>
                  <th>Competition</th>
                </tr>
              </thead>
              <tbody>
                {seo.competitors.map((comp, index) => (
                  <tr key={index}>
                    <td style={{ fontSize: '0.85rem' }}>{comp.name}</td>
                    <td><strong>{comp.commonKeywords}</strong></td>
                    <td>
                      <span className="badge warning">{comp.competitionLevel}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>
      </div>

      <CollapsibleCard title="Backlink Profile" icon="fas fa-link" defaultOpen={false}>
        <div className="grid grid-3">
          <div className="metric">
            <span className="metric-value">{seo.backlinks.total.toLocaleString()}</span>
            <span className="metric-label">Total Backlinks</span>
          </div>
          <div className="metric">
            <span className="metric-value">{seo.backlinks.referringDomains}</span>
            <span className="metric-label">Referring Domains</span>
          </div>
          <div className="metric">
            <span className="metric-value">{seo.backlinks.textLinks}%</span>
            <span className="metric-label">Text Links</span>
          </div>
        </div>
      </CollapsibleCard>

      {/* Analysis Section */}
      <div className="alert error" style={{ marginTop: '1.5rem' }}>
        <i className="fas fa-exclamation-circle"></i>
        <div>
          <strong>Summary:</strong> Lost 10,160 clicks YoY due to ranking drops. High-value terms like "hot tub cover" (-222) and "hot tub accessories" (-98) hit hardest. Root cause: 1,365 pages with nofollow links blocking PageRank flow.
        </div>
      </div>

      <div className="alert success">
        <i className="fas fa-rocket"></i>
        <div>
          <strong>Recovery:</strong> Fix nofollow links to restore rankings in 4-8 weeks. Strong engagement (3:17 duration, 91% Canadian) proves the site converts - just need traffic back.
        </div>
      </div>

      <CollapsibleCard title="Keyword Research Data" icon="fas fa-key" defaultOpen={false}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          SEMrush keyword research data organized by category for campaign planning.
        </p>
        <div className="file-links">
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Summary.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Summary</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Overview of all keywords</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Chemicals_Generic.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Chemicals (Generic)</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Water care terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Chemicals_Brand.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Chemicals (Brand)</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Branded chemical terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Filters.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Filters</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Filter-related keywords</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Accessories.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Accessories</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Accessory terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Maintenance.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Maintenance</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Maintenance keywords</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Parts_Pumps.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Parts - Pumps</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Pump-related terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Parts_Heaters.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Parts - Heaters</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Heater-related terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Parts_Jets.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Parts - Jets</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Jet-related terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Parts_Control.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Parts - Control</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Control panel terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Parts_Other.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Parts - Other</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Miscellaneous parts</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Commercial_Intent.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Commercial Intent</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>High-intent buyer terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Location_Based.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Location Based</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Geo-targeted terms</div>
            </div>
          </a>
          <a href="/09-raw-data/keyword-research/Copy_of_hottubstore_sem_keywords_Campaign_Notes.csv" download className="file-link">
            <i className="fas fa-file-csv"></i>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Campaign Notes</div>
              <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Campaign planning notes</div>
            </div>
          </a>
        </div>
      </CollapsibleCard>

      <CollapsibleCard title="Related Documentation" icon="fas fa-file-alt" defaultOpen={false}>
        <div className="file-links">
          <a href="/09-raw-data/pdf-reports/GA4__Ads_+_GSC_Report-hottubstore_ca-18th_Nov_2025.pdf" target="_blank" rel="noopener noreferrer" className="file-link">
            <i className="fas fa-file-pdf"></i>
            <span>GA4 + Ads + GSC Report</span>
          </a>
          <a href="/09-raw-data/pdf-reports/Monthly_SEO-hottubstore_ca-14th_Nov_2025 (1).pdf" target="_blank" rel="noopener noreferrer" className="file-link">
            <i className="fas fa-file-pdf"></i>
            <span>Monthly SEO Report</span>
          </a>
        </div>
      </CollapsibleCard>
    </div>
  );
}

export default SEOAnalysis;
