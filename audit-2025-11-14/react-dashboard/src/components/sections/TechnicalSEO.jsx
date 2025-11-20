import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { auditData } from '../../data/auditData';

function TechnicalSEO() {
  const { technicalSEO } = auditData;

  // Data for bar chart
  const issueCountData = technicalSEO.criticalIssues.map(issue => ({
    name: issue.issue.substring(0, 25) + '...', // Shorten for chart
    count: issue.count,
    fullName: issue.issue
  }));

  // Data for pie chart
  const pieData = technicalSEO.issueBreakdown.map(item => ({
    name: item.category,
    value: item.count
  }));

  const COLORS = ['#3498db', '#27ae60', '#f39c12', '#e74c3c'];

  const getSeverityBadge = (severity) => {
    const styles = {
      critical: { background: '#e74c3c', color: 'white' },
      high: { background: '#f39c12', color: 'white' },
      medium: { background: '#3498db', color: 'white' }
    };
    return styles[severity.toLowerCase()] || { background: '#7f8c8d', color: 'white' };
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-wrench"></i> Technical SEO Issues</h2>
        <p className="section-description">
          Critical technical problems blocking search engine crawling and indexing
        </p>
      </div>

      <div className="alert error">
        <i className="fas fa-exclamation-triangle"></i>
        <div>
          <strong>Critical Technical Issues:</strong> {technicalSEO.totalIssues} technical SEO issues identified, with nofollow internal links affecting ALL {technicalSEO.criticalIssues[0].count.toLocaleString()} pages being the primary concern.
        </div>
      </div>

      <div className="metric" style={{ maxWidth: '400px', margin: '0 auto 1.5rem' }}>
        <span className="metric-value" style={{ color: '#e74c3c' }}>{technicalSEO.totalIssues}</span>
        <span className="metric-label">Total Technical Issues</span>
      </div>

      <div className="card">
        <h3><i className="fas fa-exclamation-circle"></i> Critical Issues Overview</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Issue</th>
                <th>Count</th>
                <th>Severity</th>
                <th>Impact</th>
              </tr>
            </thead>
            <tbody>
              {technicalSEO.criticalIssues.map((issue, index) => (
                <tr key={index} className={issue.severity === 'critical' ? 'highlight' : ''}>
                  <td><strong>{issue.issue}</strong></td>
                  <td><strong>{issue.count.toLocaleString()}</strong></td>
                  <td>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      ...getSeverityBadge(issue.severity)
                    }}>
                      {issue.severity}
                    </span>
                  </td>
                  <td>{issue.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-chart-bar"></i> Issue Counts by Category</h3>
        <div className="chart-container chart-container-large">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={issueCountData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8ed" />
              <XAxis type="number" stroke="#7f8c8d" style={{ fontSize: '0.85rem' }} />
              <YAxis type="category" dataKey="name" stroke="#7f8c8d" style={{ fontSize: '0.85rem' }} width={180} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '6px' }}
                formatter={(value, name, props) => [value, props.payload.fullName]}
              />
              <Legend />
              <Bar dataKey="count" fill="#e74c3c" name="Issue Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-chart-pie"></i> Issue Breakdown by Category</h3>
        <div className="chart-container chart-container-large">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e1e8ed', borderRadius: '6px' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="alert info">
        <i className="fas fa-info-circle"></i>
        <div>
          <strong>Primary Root Cause:</strong> The internal links with nofollow attributes issue affects every single page on the site (1,365 pages). Removing these nofollow attributes is the #1 priority fix that will restore PageRank flow and dramatically improve organic search visibility.
        </div>
      </div>
    </div>
  );
}

export default TechnicalSEO;
