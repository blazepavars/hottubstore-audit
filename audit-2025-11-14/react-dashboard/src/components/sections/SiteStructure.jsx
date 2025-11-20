import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';

function SiteStructure() {
  const { siteStructure } = auditData;

  // Data for page distribution pie chart
  const pageDistributionData = siteStructure.pageDistribution;

  // Data for page types bar chart
  const pageTypesData = [
    { name: 'Product Pages', count: siteStructure.overview.productPages },
    { name: 'Collection Pages', count: siteStructure.overview.collectionPages },
    { name: 'Static Pages', count: siteStructure.overview.staticPages },
    { name: 'Blog Posts', count: siteStructure.overview.blogPosts }
  ];

  const COLORS = ['#3498db', '#27ae60', '#f39c12', '#e74c3c'];

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-sitemap"></i> Site Structure & Content Analysis</h2>
        <p className="section-description">
          Comprehensive breakdown of {siteStructure.overview.totalPages.toLocaleString()} pages and {siteStructure.mediaAssets.images.toLocaleString()} media assets
        </p>
      </div>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Site Scale:</strong> HotTubStore.ca is a large e-commerce site with 1,266 pages (80.9% product pages) and 27,637 images. This scale makes technical SEO fixes even more critical for recovery.
        </div>
      </div>

      <div className="grid grid-4">
        <div className="metric">
          <span className="metric-value">{siteStructure.overview.totalPages.toLocaleString()}</span>
          <span className="metric-label">Total Pages</span>
        </div>
        <div className="metric">
          <span className="metric-value">{siteStructure.overview.productPages.toLocaleString()}</span>
          <span className="metric-label">Product Pages</span>
        </div>
        <div className="metric">
          <span className="metric-value">{siteStructure.overview.collectionPages}</span>
          <span className="metric-label">Collection Pages</span>
        </div>
        <div className="metric">
          <span className="metric-value">{siteStructure.mediaAssets.images.toLocaleString()}</span>
          <span className="metric-label">Total Images</span>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3><i className="fas fa-file-alt"></i> Page Distribution Overview</h3>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Page Category</th>
                  <th>Count</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {pageDistributionData.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.category}</strong></td>
                    <td>{item.count.toLocaleString()}</td>
                    <td>{item.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3><i className="fas fa-chart-pie"></i> Page Distribution Chart</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pageDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {pageDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '6px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-chart-bar"></i> Page Types Breakdown</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pageTypesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8ed" />
              <XAxis dataKey="name" stroke="#7f8c8d" style={{ fontSize: '0.85rem' }} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#7f8c8d" style={{ fontSize: '0.85rem' }} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '6px' }}
              />
              <Legend />
              <Bar dataKey="count" fill="#3498db" name="Page Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3><i className="fas fa-images"></i> Media Assets</h3>
          <div className="grid grid-2">
            <div className="metric">
              <span className="metric-value">{siteStructure.mediaAssets.images.toLocaleString()}</span>
              <span className="metric-label">Total Images</span>
            </div>
            <div className="metric">
              <span className="metric-value">{siteStructure.mediaAssets.videos}</span>
              <span className="metric-label">Total Videos</span>
            </div>
          </div>
          <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f8f9fa', borderRadius: '6px' }}>
            <p style={{ margin: 0, color: '#7f8c8d' }}>
              <i className="fas fa-calculator"></i> <strong>Average:</strong> {siteStructure.mediaAssets.avgImagesPerPage} images per page
            </p>
          </div>
        </div>

        <div className="card">
          <h3><i className="fas fa-lightbulb"></i> Structure Insights</h3>
          <ul className="findings-list">
            <li>
              <strong>Product-Heavy Architecture:</strong> 80.9% of pages are product pages, typical for e-commerce
            </li>
            <li>
              <strong>Image Optimization Opportunity:</strong> 27,637 images provide significant optimization potential
            </li>
            <li>
              <strong>Content Expansion Potential:</strong> Only 22 blog posts suggests room for content marketing growth
            </li>
            <li>
              <strong>Collection Strategy:</strong> 184 collection pages provide strong internal linking opportunities
            </li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-exclamation-circle"></i> Impact on Technical SEO</h3>
        <p>
          With 1,266 pages affected by the nofollow internal links issue, fixing this single technical problem will restore PageRank flow across the entire site architecture. The large image count (27,637) also means mobile performance optimization will have substantial impact.
        </p>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          <div className="metric">
            <span className="metric-value" style={{ color: '#e74c3c' }}>1,266</span>
            <span className="metric-label">Pages Affected by Nofollow</span>
          </div>
          <div className="metric">
            <span className="metric-value" style={{ color: '#f39c12' }}>27,637</span>
            <span className="metric-label">Images Need Optimization</span>
          </div>
          <div className="metric">
            <span className="metric-value" style={{ color: '#27ae60' }}>100%</span>
            <span className="metric-label">Site Coverage Analyzed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SiteStructure;
