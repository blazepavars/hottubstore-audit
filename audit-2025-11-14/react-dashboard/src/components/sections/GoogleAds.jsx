import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';
import CollapsibleCard from '../CollapsibleCard';

function GoogleAds() {
  const { googleAds } = auditData;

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

  // Campaign conversion data for chart
  const campaignConversionData = googleAds.campaigns.map(campaign => ({
    name: campaign.name.split('|').pop().trim(),
    conversions: campaign.conversions,
    change: campaign.conversionsChange
  }));

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-ad"></i> Google Ads Performance</h2>
        <p className="section-description">
          PPC campaign analysis with year-over-year performance comparison
        </p>
      </div>

      {/* Period Comparison - Bold Timeline */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        gap: '0',
        marginBottom: '1.5rem',
        position: 'relative'
      }}>
        {/* 2025 - Current */}
        <div style={{
          textAlign: 'right',
          paddingRight: '1.5rem'
        }}>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--thermal-cool)',
            lineHeight: 1,
            fontFamily: 'DM Serif Display, serif'
          }}>
            2025
          </div>
          <div style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            marginTop: '0.25rem'
          }}>
            Aug 1 – Oct 31
          </div>
        </div>

        {/* Center Divider */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 1rem'
        }}>
          <div style={{
            width: '3px',
            height: '20px',
            background: 'linear-gradient(to bottom, transparent, var(--thermal-cool))'
          }} />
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
          <div style={{
            width: '3px',
            height: '20px',
            background: 'linear-gradient(to bottom, var(--thermal-cool), transparent)'
          }} />
        </div>

        {/* 2024 - Comparison */}
        <div style={{
          textAlign: 'left',
          paddingLeft: '1.5rem'
        }}>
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
          <div style={{
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            marginTop: '0.25rem'
          }}>
            Aug 1 – Oct 31
          </div>
        </div>
      </div>

      {/* Success Alert */}
      <div className="alert success" style={{ marginBottom: '2rem' }}>
        <i className="fas fa-trophy"></i>
        <div>
          <strong>Outstanding ROI:</strong> +67.8% conversions achieved with -16.1% ad spend reduction. Cost per conversion cut in half to CA$9.01. Exceptional efficiency gains across all campaigns.
        </div>
      </div>

      {/* Top KPIs Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        {googleAds.overallMetrics.map((metric, index) => (
          <div key={index} style={{
            background: metric.highlight ? 'linear-gradient(135deg, rgba(100, 255, 218, 0.1) 0%, rgba(100, 255, 218, 0.05) 100%)' : 'var(--card-bg)',
            border: metric.highlight ? '1px solid rgba(100, 255, 218, 0.3)' : '1px solid var(--card-border)',
            borderRadius: '12px',
            padding: '1.25rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem'
            }}>
              {metric.metric}
            </div>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.25rem'
            }}>
              {metric.current}
            </div>
            <div style={{
              fontSize: '0.9rem',
              fontWeight: 600,
              color: metric.color
            }}>
              {metric.change}
            </div>
          </div>
        ))}
      </div>

      {/* Key Highlights */}
      <CollapsibleCard title="Performance Highlights" icon="fas fa-star">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          {googleAds.highlights.map((highlight, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem',
              background: 'rgba(100, 255, 218, 0.05)',
              borderRadius: '8px',
              border: '1px solid rgba(100, 255, 218, 0.1)'
            }}>
              <i className="fas fa-check-circle" style={{ color: 'var(--thermal-cool)', fontSize: '1rem' }}></i>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{highlight}</span>
            </div>
          ))}
        </div>
      </CollapsibleCard>

      {/* Campaign Performance */}
      <CollapsibleCard title="Campaign Breakdown" icon="fas fa-bullhorn">
        <div style={{ overflowX: 'auto' }}>
          {googleAds.campaigns.map((campaign, index) => (
            <div key={index} style={{
              background: 'var(--base-darker)',
              borderRadius: '12px',
              padding: '1.5rem',
              marginBottom: index < googleAds.campaigns.length - 1 ? '1rem' : 0,
              border: '1px solid var(--card-border)'
            }}>
              {/* Campaign Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(100, 255, 218, 0.1)'
              }}>
                <div>
                  <h4 style={{
                    margin: 0,
                    fontSize: '1rem',
                    color: 'var(--text-primary)',
                    fontWeight: 600
                  }}>
                    {campaign.name}
                  </h4>
                  <span style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)'
                  }}>
                    {campaign.share}% of total clicks
                  </span>
                </div>
                <span className={`badge ${campaign.status === 'top-performer' ? 'success' : campaign.status === 'strong' ? 'info' : 'neutral'}`}>
                  {campaign.status}
                </span>
              </div>

              {/* Campaign Metrics Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Impressions</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{campaign.impressions}</div>
                  <div style={{ fontSize: '0.8rem', color: campaign.impressionsChange.startsWith('+') ? 'var(--thermal-cool)' : 'var(--thermal-hot)' }}>
                    {campaign.impressionsChange}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Clicks</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{campaign.clicks.toLocaleString()}</div>
                  <div style={{ fontSize: '0.8rem', color: campaign.clicksChange.startsWith('+') ? 'var(--thermal-cool)' : 'var(--thermal-hot)' }}>
                    {campaign.clicksChange}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>CTR</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{campaign.ctr}</div>
                  <div style={{ fontSize: '0.8rem', color: campaign.ctrChange.startsWith('+') ? 'var(--thermal-cool)' : campaign.ctrChange === '-0%' ? 'var(--text-muted)' : 'var(--thermal-hot)' }}>
                    {campaign.ctrChange}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Cost</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{campaign.cost}</div>
                  <div style={{ fontSize: '0.8rem', color: campaign.costChange.startsWith('-') ? 'var(--thermal-cool)' : 'var(--thermal-warm)' }}>
                    {campaign.costChange}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>CPC</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{campaign.cpc}</div>
                  <div style={{ fontSize: '0.8rem', color: campaign.cpcChange.startsWith('-') ? 'var(--thermal-cool)' : 'var(--thermal-warm)' }}>
                    {campaign.cpcChange}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Conversions</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--thermal-cool)' }}>{campaign.conversions.toLocaleString()}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--thermal-cool)', fontWeight: 600 }}>
                    {campaign.conversionsChange}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conversion Chart */}
        <div className="chart-container" style={{ marginTop: '1.5rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={campaignConversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 255, 218, 0.1)" />
              <XAxis
                dataKey="name"
                stroke="#8892b0"
                style={{ fontSize: '0.85rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
              />
              <YAxis
                stroke="#8892b0"
                style={{ fontSize: '0.85rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
                label={{ value: 'Conversions', angle: -90, position: 'insideLeft', fill: '#a8b2d1' }}
              />
              <Tooltip
                contentStyle={tooltipStyle.contentStyle}
                labelStyle={tooltipStyle.labelStyle}
                itemStyle={tooltipStyle.itemStyle}
              />
              <Legend wrapperStyle={{ fontFamily: 'Manrope, sans-serif', color: '#a8b2d1' }} />
              <Bar dataKey="conversions" fill="#64ffda" name="Conversions" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CollapsibleCard>

      {/* Strategic Insight */}
      <div className="alert info" style={{ marginTop: '1.5rem' }}>
        <i className="fas fa-lightbulb"></i>
        <div>
          <strong>Strategic Insight:</strong> The exceptional Google Ads performance proves HotTubStore.ca has strong product-market fit. The paid traffic success provides a revenue bridge while organic traffic is recovered through technical fixes.
        </div>
      </div>

      {/* Source Files */}
      <CollapsibleCard title="Source Data Files" icon="fas fa-file-alt" defaultOpen={false}>
        <div className="file-links">
          <a href="/09-raw-data/pdf-reports/GA4__Ads_+_GSC_Report-hottubstore_ca-18th_Nov_2025.pdf" className="file-link" target="_blank" rel="noopener noreferrer">
            <i className="fas fa-file-pdf"></i>
            <span>GA4 + Ads + GSC Combined Report</span>
          </a>
          <a href="/09-raw-data/pdf-reports/Google_Ads_Report-August_1__2025_-_October_31__2025-14th_Nov_2025 (1).pdf" className="file-link" target="_blank" rel="noopener noreferrer">
            <i className="fas fa-file-pdf"></i>
            <span>Google Ads Performance Report (Aug-Oct 2025)</span>
          </a>
        </div>
      </CollapsibleCard>
    </div>
  );
}

export default GoogleAds;
