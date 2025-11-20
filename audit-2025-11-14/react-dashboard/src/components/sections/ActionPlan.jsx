import CollapsibleCard from '../CollapsibleCard';

function ActionPlan() {
  const recommendations = [
    {
      category: 'Critical Technical Fixes',
      priority: 'Critical',
      items: [
        { task: 'Remove nofollow attribute from internal links', impact: 'Restore PageRank flow to 1,365 blocked pages', effort: 'Medium' },
        { task: 'Fix broken internal links', impact: 'Repair 99 broken links affecting crawlability', effort: 'Low' },
        { task: 'Add missing meta descriptions', impact: 'Improve CTR on 53 pages without descriptions', effort: 'Low' },
        { task: 'Resolve duplicate content issues', impact: 'Fix 48 pages with duplicate content', effort: 'Medium' }
      ]
    },
    {
      category: 'Performance Optimization',
      priority: 'High',
      items: [
        { task: 'Optimize Largest Contentful Paint (LCP)', impact: 'Reduce mobile load time from 15.8s toward 2.5s target', effort: 'High' },
        { task: 'Implement image lazy loading', impact: 'Improve initial page load performance', effort: 'Medium' },
        { task: 'Optimize render-blocking resources', impact: 'Reduce First Contentful Paint time', effort: 'Medium' },
        { task: 'Enable text compression', impact: 'Reduce page weight and improve load times', effort: 'Low' }
      ]
    },
    {
      category: 'Content Improvements',
      priority: 'Medium',
      items: [
        { task: 'Rewrite "Hot Tub Steps Buying Guide"', impact: 'Currently lowest performing content piece', effort: 'Medium' },
        { task: 'Update underperforming blog posts', impact: 'Improve rankings for 7 low-traffic posts', effort: 'High' },
        { task: 'Add internal links to orphan pages', impact: 'Connect isolated content to site structure', effort: 'Low' },
        { task: 'Optimize existing top performers', impact: 'Maximize traffic from 6 high-performing posts', effort: 'Medium' }
      ]
    },
    {
      category: 'SEO Enhancements',
      priority: 'Medium',
      items: [
        { task: 'Submit updated sitemap to Search Console', impact: 'Accelerate re-crawling after fixes', effort: 'Low' },
        { task: 'Implement structured data markup', impact: 'Enhance search result appearance', effort: 'Medium' },
        { task: 'Optimize for target keywords', impact: 'Improve rankings for high-value terms', effort: 'High' },
        { task: 'Build quality backlinks', impact: 'Increase domain authority from current 122 referring domains', effort: 'High' }
      ]
    }
  ];

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'danger';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      default: return 'neutral';
    }
  };

  const getEffortClass = (effort) => {
    switch (effort) {
      case 'Low': return 'success';
      case 'Medium': return 'info';
      case 'High': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2><i className="fas fa-clipboard-list"></i> Suggested Actions</h2>
        <p className="section-description">
          Recommended fixes based on audit findings - prioritized by potential impact
        </p>
      </div>

      <div className="alert info">
        <i className="fas fa-lightbulb"></i>
        <div>
          These are suggestions based on our analysis. We recommend starting with critical technical fixes as they may have the highest impact on organic visibility.
        </div>
      </div>

      {recommendations.map((section, sectionIndex) => (
        <CollapsibleCard
          key={sectionIndex}
          title={section.category}
          icon={
            section.priority === 'Critical' ? 'fas fa-exclamation-triangle' :
            section.priority === 'High' ? 'fas fa-arrow-up' : 'fas fa-wrench'
          }
          defaultOpen={sectionIndex === 0}
        >
          <div style={{ marginBottom: '1rem' }}>
            <span className={`badge ${getPriorityClass(section.priority)}`}>
              {section.priority} Priority
            </span>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Recommendation</th>
                  <th>Potential Impact</th>
                  <th>Effort</th>
                </tr>
              </thead>
              <tbody>
                {section.items.map((item, itemIndex) => (
                  <tr key={itemIndex}>
                    <td style={{ fontWeight: 500 }}>{item.task}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{item.impact}</td>
                    <td>
                      <span className={`badge ${getEffortClass(item.effort)}`}>
                        {item.effort}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleCard>
      ))}
    </div>
  );
}

export default ActionPlan;
