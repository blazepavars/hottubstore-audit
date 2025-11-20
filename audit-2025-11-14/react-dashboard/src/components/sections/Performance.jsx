import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { auditData } from '../../data/auditData';

function Performance() {
  const { performance } = auditData;

  // Data for Core Web Vitals comparison chart
  const coreWebVitalsChartData = performance.coreWebVitals.map(vital => {
    // Extract numeric values from strings
    const valueStr = vital.value.replace('s', '').replace('ms', '');
    const targetStr = vital.target.replace('<', '').replace('s', '').replace('ms', '');

    let value = parseFloat(valueStr);
    let target = parseFloat(targetStr);

    // Convert milliseconds to seconds for consistency
    if (vital.value.includes('ms')) {
      value = value / 1000;
    }
    if (vital.target.includes('ms')) {
      target = target / 1000;
    }

    return {
      metric: vital.metric,
      value: value,
      target: target,
      status: vital.status
    };
  });

  // Data for optimization time savings chart
  const optimizationChartData = performance.optimizationOpportunities.map(opp => {
    // Extract numeric value from time savings
    let timeValue = parseFloat(opp.time.replace('s', '').replace('ms', ''));
    // Convert milliseconds to seconds
    if (opp.time.includes('ms')) {
      timeValue = timeValue / 1000;
    }

    return {
      opportunity: opp.opportunity.length > 25 ? opp.opportunity.substring(0, 25) + '...' : opp.opportunity,
      fullName: opp.opportunity,
      time: timeValue,
      impact: opp.impact
    };
  });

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

  // Custom tooltip for optimization chart
  const CustomOptimizationTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(13, 21, 37, 0.95)',
          border: '1px solid rgba(100, 255, 218, 0.2)',
          borderRadius: '12px',
          padding: '12px 16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          fontFamily: 'Manrope, sans-serif'
        }}>
          <p style={{ color: '#e6f1ff', fontWeight: 600, margin: '0 0 8px 0' }}>{payload[0].payload.fullName}</p>
          <p style={{ color: '#64ffda', margin: 0 }}>Time Saved: {payload[0].value}s</p>
          <p style={{ color: '#8892b0', margin: '8px 0 0 0', fontSize: '0.9em' }}>Impact: {payload[0].payload.impact}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-tachometer-alt"></i> Site Performance</h2>
        <p className="section-description">
          PageSpeed analysis and Core Web Vitals assessment
        </p>
      </div>

      <div className="alert error">
        <i className="fas fa-mobile-alt"></i>
        <div>
          <strong>Mobile Performance Crisis:</strong> Mobile PageSpeed score of {performance.pageSpeed.mobile.score} with {performance.pageSpeed.mobile.lcp}s LCP is severely impacting {auditData.seo.trafficQuality.mobileTraffic}% of users. This is a critical revenue-blocking issue.
        </div>
      </div>

      <div className="grid grid-2">
        <div className="metric">
          <span className="metric-value negative">{performance.pageSpeed.mobile.score}</span>
          <span className="metric-label">Mobile PageSpeed Score</span>
          <span className="metric-badge" style={{ background: '#e74c3c', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', marginTop: '0.5rem', display: 'inline-block' }}>Poor - {performance.pageSpeed.mobile.lcp}s LCP</span>
        </div>
        <div className="metric">
          <span className="metric-value" style={{ color: '#f39c12' }}>{performance.pageSpeed.desktop.score}</span>
          <span className="metric-label">Desktop PageSpeed Score</span>
          <span className="metric-badge" style={{ background: '#f39c12', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', marginTop: '0.5rem', display: 'inline-block' }}>Needs Improvement - {performance.pageSpeed.desktop.lcp}s LCP</span>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-heartbeat"></i> Core Web Vitals</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Current Value</th>
                <th>Target</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {performance.coreWebVitals.map((vital, index) => (
                <tr key={index}>
                  <td><strong>{vital.metric}</strong></td>
                  <td>{vital.value}</td>
                  <td>{vital.target}</td>
                  <td>
                    <span className={`status-badge ${vital.status}`}>
                      {vital.status === 'poor' && <i className="fas fa-times-circle"></i>}
                      {vital.status === 'good' && <i className="fas fa-check-circle"></i>}
                      {' '}
                      {vital.status.charAt(0).toUpperCase() + vital.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={coreWebVitalsChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 255, 218, 0.1)" />
              <XAxis
                dataKey="metric"
                stroke="#8892b0"
                style={{ fontSize: '0.85rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
              />
              <YAxis
                stroke="#8892b0"
                style={{ fontSize: '0.85rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
                label={{
                  value: 'Time (seconds)',
                  angle: -90,
                  position: 'insideLeft',
                  fill: '#a8b2d1',
                  style: { fontFamily: 'Manrope, sans-serif' }
                }}
              />
              <Tooltip
                contentStyle={tooltipStyle.contentStyle}
                labelStyle={tooltipStyle.labelStyle}
                itemStyle={tooltipStyle.itemStyle}
              />
              <Legend wrapperStyle={{ fontFamily: 'Manrope, sans-serif', color: '#a8b2d1' }} />
              <Bar dataKey="value" fill="#ff6b6b" name="Current Value" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="#64ffda" name="Target Value" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3><i className="fas fa-wrench"></i> Optimization Opportunities</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Savings</th>
                <th>Impact</th>
                <th>Time Saved</th>
              </tr>
            </thead>
            <tbody>
              {performance.optimizationOpportunities.map((opp, index) => (
                <tr key={index}>
                  <td><strong>{opp.opportunity}</strong></td>
                  <td>{opp.savings}</td>
                  <td>
                    <span className={`status-badge ${opp.impact.toLowerCase()}`}>
                      {opp.impact === 'High' && <i className="fas fa-arrow-up"></i>}
                      {opp.impact === 'Medium' && <i className="fas fa-arrow-right"></i>}
                      {' '}
                      {opp.impact}
                    </span>
                  </td>
                  <td>{opp.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={optimizationChartData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 255, 218, 0.1)" />
              <XAxis
                type="number"
                stroke="#8892b0"
                style={{ fontSize: '0.85rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
                label={{
                  value: 'Time Savings (seconds)',
                  position: 'insideBottom',
                  offset: -5,
                  fill: '#a8b2d1',
                  style: { fontFamily: 'Manrope, sans-serif' }
                }}
              />
              <YAxis
                dataKey="opportunity"
                type="category"
                stroke="#8892b0"
                style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif' }}
                tick={{ fill: '#8892b0' }}
                width={150}
              />
              <Tooltip content={<CustomOptimizationTooltip />} />
              <Legend wrapperStyle={{ fontFamily: 'Manrope, sans-serif', color: '#a8b2d1' }} />
              <Bar dataKey="time" fill="#64ffda" name="Time Saved (seconds)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Performance;
