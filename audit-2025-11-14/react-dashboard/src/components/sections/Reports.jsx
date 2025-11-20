import { useState } from 'react';
import CollapsibleCard from '../CollapsibleCard';

function Reports() {
  const [viewingPdf, setViewingPdf] = useState(null);

  const pdfReports = [
    {
      id: 1,
      title: 'GA4 + Ads + GSC Combined Report',
      description: 'Comprehensive combined report with Google Analytics 4 data, Google Ads performance, and Google Search Console metrics for Nov 2025.',
      filename: 'GA4__Ads_+_GSC_Report-hottubstore_ca-18th_Nov_2025.pdf',
      path: '/09-raw-data/pdf-reports/GA4__Ads_+_GSC_Report-hottubstore_ca-18th_Nov_2025.pdf',
      icon: 'fa-chart-line',
      color: 'var(--thermal-cool)',
      highlights: [
        'Complete GA4 traffic analysis',
        'Google Ads conversion data',
        'Search Console performance',
        'AI search platform insights'
      ]
    },
    {
      id: 2,
      title: 'Technical Site Audit Report',
      description: 'Full technical SEO audit identifying 574 issues including critical nofollow links problem affecting all 1,365 pages.',
      filename: 'Site_Audit__Full_Report-hottubstore_ca-14th_Nov_2025.pdf',
      path: '/09-raw-data/pdf-reports/Site_Audit__Full_Report-hottubstore_ca-14th_Nov_2025.pdf',
      icon: 'fa-wrench',
      color: 'var(--thermal-hot)',
      highlights: [
        '574 technical issues',
        '1,365 pages with nofollow links',
        '99 broken internal links',
        '51 4xx status errors'
      ]
    },
    {
      id: 3,
      title: 'Monthly SEO Report',
      description: 'Comprehensive SEO performance analysis including traffic, keywords, backlinks, and competitor insights for October 2025.',
      filename: 'Monthly_SEO-hottubstore_ca-14th_Nov_2025 (1).pdf',
      path: '/09-raw-data/pdf-reports/Monthly_SEO-hottubstore_ca-14th_Nov_2025 (1).pdf',
      icon: 'fa-search',
      color: 'var(--thermal-cool-muted)',
      highlights: [
        'Traffic decline analysis',
        '1,113 ranked keywords',
        'Top 5 competitor breakdown',
        '897 backlinks profile'
      ]
    },
    {
      id: 4,
      title: 'Google Ads Performance Report',
      description: 'Complete Google Ads campaign analysis showing outstanding performance with conversion rates and cost efficiency for Aug-Oct 2025.',
      filename: 'Google_Ads_Report-August_1__2025_-_October_31__2025-14th_Nov_2025 (1).pdf',
      path: '/09-raw-data/pdf-reports/Google_Ads_Report-August_1__2025_-_October_31__2025-14th_Nov_2025 (1).pdf',
      icon: 'fa-ad',
      color: 'var(--thermal-warm)',
      highlights: [
        '+67.8% conversion growth',
        '12.1% conversion rate',
        'CA$9.01 cost per conversion',
        '1,470 total conversions'
      ]
    }
  ];

  const additionalFiles = [
    {
      title: 'Keyword Research Data',
      description: 'Complete keyword analysis with 474 keywords including volume, difficulty, and competitive data.',
      filename: 'Copy of hottubstore_sem_keywords.xlsx',
      path: '/09-raw-data/original-files/Copy of hottubstore_sem_keywords.xlsx',
      icon: 'fa-file-excel'
    }
  ];

  const handleDownload = (path, filename) => {
    const link = document.createElement('a');
    link.href = path;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-file-pdf"></i> Reports & Downloads</h2>
        <p className="section-description">
          Access all official audit reports and raw data files for detailed analysis
        </p>
      </div>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Official Documentation:</strong> These PDF reports contain the complete audit findings with visual charts, detailed breakdowns, and actionable recommendations. View in-app or download to share with stakeholders.
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
        {pdfReports.map((report) => (
          <div key={report.id} className="card" style={{
            borderTop: `3px solid ${report.color}`,
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: report.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--base-darkest)',
                fontSize: '1.25rem',
                flexShrink: 0
              }}>
                <i className={`fas ${report.icon}`}></i>
              </div>
              <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{report.title}</h3>
            </div>

            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
              marginBottom: '1rem',
              flex: 1,
              lineHeight: '1.5'
            }}>
              {report.description}
            </p>

            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--text-accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Findings:</strong>
              <ul style={{
                margin: '0.5rem 0 0 0',
                paddingLeft: '1.25rem',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)'
              }}>
                {report.highlights.map((highlight, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
              <button
                onClick={() => setViewingPdf(report)}
                className="file-link"
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  background: 'transparent',
                  border: `1px solid ${report.color}`,
                  color: report.color,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-eye"></i> View
              </button>
              <button
                onClick={() => handleDownload(report.path, report.filename)}
                className="file-link"
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  background: report.color,
                  color: 'var(--base-darkest)',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <i className="fas fa-download"></i> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      <CollapsibleCard title="Additional Data Files" icon="fas fa-folder-open">
        <div className="file-links">
          {additionalFiles.map((file, index) => (
            <a
              key={index}
              href={file.path}
              className="file-link"
              download={file.filename}
            >
              <i className={`fas ${file.icon}`}></i>
              <div>
                <strong>{file.title}</strong>
                <br />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{file.description}</span>
              </div>
            </a>
          ))}
        </div>
      </CollapsibleCard>

      <CollapsibleCard title="How to Use These Reports" icon="fas fa-share-alt" defaultOpen={false}>
        <ul className="findings-list">
          <li>
            <strong>GA4 + Ads + GSC Report:</strong> Primary reference combining all Google data sources - ideal for comprehensive analysis
          </li>
          <li>
            <strong>Technical Audit Report:</strong> Provide to development team as the primary reference for technical fix implementation
          </li>
          <li>
            <strong>Monthly SEO Report:</strong> Share with marketing team to understand traffic decline causes and keyword opportunities
          </li>
          <li>
            <strong>Google Ads Report:</strong> Present to stakeholders to demonstrate ROI and justify continued ad spend investment
          </li>
          <li>
            <strong>Keyword Research:</strong> Use for content strategy planning and identifying high-value search terms to target
          </li>
        </ul>
      </CollapsibleCard>

      {/* PDF Viewer Modal */}
      {viewingPdf && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.85)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            padding: '1rem'
          }}
          onClick={() => setViewingPdf(null)}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
            padding: '0.5rem 1rem',
            background: 'var(--base-darker)',
            borderRadius: '12px',
            border: '1px solid rgba(100, 255, 218, 0.2)'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: viewingPdf.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--base-darkest)',
                fontSize: '1rem'
              }}>
                <i className={`fas ${viewingPdf.icon}`}></i>
              </div>
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1rem' }}>{viewingPdf.title}</h3>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => handleDownload(viewingPdf.path, viewingPdf.filename)}
                style={{
                  padding: '0.5rem 1rem',
                  background: viewingPdf.color,
                  color: 'var(--base-darkest)',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <i className="fas fa-download"></i> Download
              </button>
              <button
                onClick={() => setViewingPdf(null)}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--thermal-hot)',
                  color: 'var(--base-darkest)',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <i className="fas fa-times"></i> Close
              </button>
            </div>
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(100, 255, 218, 0.2)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <iframe
              src={viewingPdf.path}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                background: 'white'
              }}
              title={viewingPdf.title}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
