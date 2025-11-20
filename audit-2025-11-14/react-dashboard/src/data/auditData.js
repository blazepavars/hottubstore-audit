// Data from GA4 + Ads + GSC Report - Nov 18, 2025
// Period: Aug 1 – Oct 31, 2025 vs Aug 1 – Oct 31, 2024

export const auditData = {
  // Overview Metrics
  overview: {
    // Key Performance Metrics
    keyMetrics: {
      revenue: { value: 'CA$582.95K', change: -25.2, status: 'critical' },
      googleAdsROI: { value: 'CA$9.01', change: -50.0, label: 'Cost/Conv', status: 'excellent' },
      organicTraffic: { value: '-72.5%', label: 'YoY Decline', status: 'critical' },
      mobileSpeed: { value: 57, label: 'PageSpeed', status: 'poor' },
      siteHealth: { value: 74, label: 'Health Score', status: 'warning' },
      technicalErrors: { value: 244, label: 'Errors', status: 'warning' }
    },

    // Traffic Sources for Pie Chart
    trafficSources: [
      { channel: 'Direct', percentage: 74.8, visits: 12366, change: 35.9, color: '#64ffda' },
      { channel: 'Organic Search', percentage: 10.8, visits: 1786, change: -72.5, color: '#ff6b6b' },
      { channel: 'Paid Search', percentage: 7.3, visits: 1210, change: -8.2, color: '#0891b2' },
      { channel: 'Social', percentage: 3.8, visits: 628, change: 12.4, color: '#f59e0b' },
      { channel: 'Email', percentage: 2.7, visits: 446, change: -15.3, color: '#8892b0' },
      { channel: 'AI Referral', percentage: 0.5, visits: 90, change: 2900, color: '#a78bfa' }
    ],

    // Root Causes with severity
    rootCauses: [
      { title: 'Nofollow Internal Links', description: '1,365 pages blocking PageRank flow', severity: 'critical', metric: '1,365 pages' },
      { title: 'Mobile LCP Critical', description: '15.8s vs 2.5s target (6x slower)', severity: 'critical', metric: '15.8s' },
      { title: 'Organic Traffic Collapse', description: '10,160 clicks lost year-over-year', severity: 'critical', metric: '-10.16K' },
      { title: 'Ranking Decline', description: 'Avg position dropped from 9.86 to 14.77', severity: 'high', metric: '+4.91' }
    ],

    // Strengths
    strengths: [
      { title: 'Google Ads Efficiency', description: '+67.8% conversions with -16.1% spend', metric: '-50% CPA' },
      { title: 'Direct Traffic Growth', description: 'Strong brand recognition driving visits', metric: '+35.9%' },
      { title: 'US Market Expansion', description: 'Growing international customer base', metric: '+63.1%' },
      { title: 'AI Traffic Emerging', description: 'New channel with high engagement', metric: '+87 sessions' },
      { title: 'Items Purchased Up', description: 'Volume increasing despite revenue drop', metric: '+8.4%' }
    ],

    // Section Summaries
    sectionSummaries: {
      seo: {
        status: 'critical',
        summary: 'Organic traffic collapsed 72.5% YoY with 10,160 clicks lost. Average position dropped from 9.86 to 14.77.',
        keyMetric: '761K impressions, 15.98K clicks'
      },
      content: {
        status: 'warning',
        summary: '23 blog posts analyzed. 6 top performers, 9 middle tier, 7 low performers, and 1 needs complete rewrite.',
        keyMetric: '26% top performers'
      },
      technical: {
        status: 'warning',
        summary: '74% site health with 244 errors, 4,486 warnings, and 6,716 notices across 1,472 crawled pages.',
        keyMetric: '1,365 nofollow links'
      },
      sitemap: {
        status: 'good',
        summary: 'Well-structured site with 1,266 pages, 1,024 products, 31 videos, and 27,637 optimized images.',
        keyMetric: '1,266 indexed pages'
      }
    },

    // Recovery Projections
    recoveryProjection: {
      monthlyLoss: { min: 10200, max: 14800 },
      annualRecovery: { min: 122400, max: 177600 },
      expectedROI: { min: 500, max: 800 }
    },

    // Priority Actions
    priorityActions: [
      { priority: 1, action: 'Remove nofollow from internal links', impact: 'Restore PageRank flow to 1,365 pages', effort: 'Medium' },
      { priority: 1, action: 'Optimize mobile LCP', impact: 'Reduce load time from 15.8s to <2.5s', effort: 'High' },
      { priority: 2, action: 'Fix 99 broken internal links', impact: 'Improve crawlability and UX', effort: 'Low' },
      { priority: 2, action: 'Add missing meta descriptions', impact: 'Improve CTR on 53 pages', effort: 'Low' },
      { priority: 3, action: 'Rewrite underperforming content', impact: 'Improve rankings for 7 posts', effort: 'Medium' }
    ]
  },

  // Google Ads Performance (Aug 1 - Oct 31, 2025 vs Aug 1 - Oct 31, 2024)
  googleAds: {
    overallMetrics: [
      { metric: 'Cost', current: 'CA$13.29K', change: '-16.1%', delta: '-CA$2.54K', status: 'efficient', color: '#27ae60', highlight: true },
      { metric: 'Conversions', current: '1.47K', change: '+67.8%', delta: '+594', status: 'excellent', color: '#27ae60', highlight: true },
      { metric: 'Cost/Conv', current: 'CA$9.01', change: '-50.0%', delta: '-CA$9.00', status: 'excellent', color: '#27ae60', highlight: true },
      { metric: 'Conv. Rate', current: '12.1%', change: '+47.3%', delta: '+3.9%', status: 'outstanding', color: '#27ae60' },
      { metric: 'CPC', current: 'CA$1.45', change: '-9.4%', delta: '-CA$0.15', status: 'efficient', color: '#27ae60' },
      { metric: 'All Conv. Rate', current: '7.2%', change: '+47.7%', delta: '+2.3%', status: 'good', color: '#27ae60' }
    ],

    campaigns: [
      {
        name: 'ON | PMAX | Primary Product Groups',
        impressions: '36.58K',
        impressionsChange: '-25%',
        clicks: 3040,
        clicksChange: '-25%',
        ctr: '8.3%',
        ctrChange: '-0%',
        cost: 'CA$5.41K',
        costChange: '-27.3%',
        cpc: 'CA$1.78',
        cpcChange: '-3.1%',
        conversions: 709,
        conversionsChange: '+27.4%',
        share: 33.2,
        status: 'top-performer'
      },
      {
        name: 'ON | PMAX | Secondary Product Groups',
        impressions: '124.61K',
        impressionsChange: '+18.9%',
        clicks: 3540,
        clicksChange: '+18.8%',
        ctr: '2.8%',
        ctrChange: '+0.8%',
        cost: 'CA$2.52K',
        costChange: '+13.4%',
        cpc: 'CA$0.71',
        cpcChange: '+27.7%',
        conversions: 435,
        conversionsChange: '+93.2%',
        share: 38.7,
        status: 'strong'
      },
      {
        name: 'ON | Search | Top Products',
        impressions: '29.42K',
        impressionsChange: '-25.7%',
        clicks: 2570,
        clicksChange: '-10.3%',
        ctr: '8.7%',
        ctrChange: '+20.6%',
        cost: 'CA$5.37K',
        costChange: '+2.3%',
        cpc: 'CA$2.09',
        cpcChange: '+9%',
        conversions: 331,
        conversionsChange: '+240.7%',
        share: 28.1,
        status: 'solid'
      }
    ],

    highlights: [
      '+67.8% conversions with -16.1% ad spend',
      'Cost per conversion cut in HALF (-50%) to CA$9.01',
      'Conversion rate improved by 47.3% to 12.1%',
      'Search campaigns showing +240.7% conversion growth',
      'PMAX Secondary achieving +93.2% more conversions'
    ]
  },

  // SEO Analysis (GSC Aug-Oct 2025)
  seo: {
    trafficAnalytics: [
      { metric: 'Impressions', value: '761.41K', change: '-225.28K', status: 'warning', color: '#f39c12' },
      { metric: 'Clicks', value: '15.98K', change: '-10.16K', status: 'warning', color: '#f39c12' },
      { metric: 'Avg CTR', value: '2.1%', change: '-0.5%', status: 'warning', color: '#f39c12' },
      { metric: 'Avg Position', value: '14.77', change: '+4.91', status: 'error', color: '#ff6b6b' }
    ],

    trafficSources: [
      { channel: 'Direct', visits: 5120, percentage: 74.8 }, // Using percentages from "Users: Default Channel Group"
      { channel: 'Organic Search', visits: 1786, percentage: 10.8 },
      { channel: 'Cross-network', visits: 0, percentage: 6.7 },
      { channel: 'Organic Shopping', visits: 0, percentage: 4.6 },
      { channel: 'Referral', visits: 127, percentage: 2.0 }
    ],

    organicPerformance: {
      traffic: '1.79K',
      trafficChange: '-72.5%', // From "Organic Search 10.8% ↓72.5%"
      keywords: 1113,
      keywordsChange: '-1%',
      trafficCost: '$4.4K'
    },

    topKeywords: [
      { rank: 1, keyword: 'hot tub store', position: 9.5, volume: 10020, traffic: 355 },
      { rank: 2, keyword: 'hot tub cover', position: 12.4, volume: 2870, traffic: 18 }, // Clicks: 18
      { rank: 3, keyword: 'hot tub covers', position: 17.3, volume: 2090, traffic: 17 }, // Clicks: 17
      { rank: 4, keyword: 'hot tub accessories', position: 4.3, volume: 3920, traffic: 48 },
      { rank: 5, keyword: 'jacuzzi parts', position: 11.3, volume: 1930, traffic: 56 }
    ],

    trafficQuality: {
      branded: 6.26,
      nonBranded: 93.74,
      avgVisitDuration: '03:17',
      bounceRate: 54.56,
      pagesPerVisit: 2.93
    },

    trafficByCountry: [
      { country: 'Canada', percentage: 91.12, visits: '10.0K', desktop: '35.10%', mobile: '64.90%' },
      { country: 'United States', percentage: 4.50, visits: '491', desktop: '100.00%', mobile: 'n/a' },
      { country: 'Philippines', percentage: 2.80, visits: '306', desktop: '100.00%', mobile: 'n/a' },
      { country: 'Turkey', percentage: 0.61, visits: '67', desktop: '100.00%', mobile: 'n/a' },
      { country: 'Belgium', percentage: 0.57, visits: '62', desktop: '100.00%', mobile: 'n/a' }
    ],

    competitors: [
      { name: 'canadahottubparts.ca', commonKeywords: 167, competitionLevel: 33 },
      { name: 'poolandhottubdepot.com', commonKeywords: 153, competitionLevel: 22 },
      { name: 'spadepot.com', commonKeywords: 111, competitionLevel: 23 },
      { name: 'masterspaparts.ca', commonKeywords: 74, competitionLevel: 20 },
      { name: 'hottubessentials.ca', commonKeywords: 54, competitionLevel: 20 }
    ],

    backlinks: {
      total: 897,
      referringDomains: 122,
      textLinks: 87.5
    },

    // Top Queries from GSC (Aug 1 - Oct 31, 2025 vs 2024)
    topQueries: [
      { query: 'hot tub store', clicks: 355, clicksChange: -265, impressions: '10.02K', impressionsChange: -896, ctr: '3.5%', ctrChange: -3.3, position: 9.54, positionChange: 1.14 },
      { query: 'hot tub stabilizer', clicks: 69, clicksChange: -75, impressions: '962', impressionsChange: 223, ctr: '7.2%', ctrChange: -12.3, position: 1.86, positionChange: 0.63 },
      { query: 'the hot tub store', clicks: 68, clicksChange: -87, impressions: '552', impressionsChange: 87, ctr: '12.3%', ctrChange: -13.7, position: 1.71, positionChange: 1.59 },
      { query: 'jacuzzi parts canada', clicks: 64, clicksChange: 37, impressions: '314', impressionsChange: 65, ctr: '20.4%', ctrChange: 9.5, position: 1.14, positionChange: -0.37 },
      { query: 'hottubstore', clicks: 59, clicksChange: -25, impressions: '413', impressionsChange: -190, ctr: '14.3%', ctrChange: -23.4, position: 1.71, positionChange: 0.01 },
      { query: 'jacuzzi parts', clicks: 56, clicksChange: 28, impressions: '1.93K', impressionsChange: 1370, ctr: '2.9%', ctrChange: -2.1, position: 11.32, positionChange: -7.86 },
      { query: 'hot tub accessories', clicks: 48, clicksChange: -98, impressions: '3.92K', impressionsChange: -619, ctr: '1.2%', ctrChange: -2, position: 4.3, positionChange: 12.9 },
      { query: 'hot tub supplies', clicks: 39, clicksChange: -6, impressions: '3.37K', impressionsChange: -1180, ctr: '1.2%', ctrChange: 0.2, position: 5.8, positionChange: 10.4 },
      { query: 'hot tub parts canada', clicks: 32, clicksChange: -46, impressions: '1.38K', impressionsChange: -56, ctr: '2.3%', ctrChange: -3.1, position: 8.41, positionChange: 2.47 },
      { query: 'bromine tablets', clicks: 31, clicksChange: -51, impressions: '3.18K', impressionsChange: -47, ctr: '1%', ctrChange: -1.6, position: 6.33, positionChange: -1.78 },
      { query: 'hottub store', clicks: 29, clicksChange: -20, impressions: '466', impressionsChange: -187, ctr: '6.2%', ctrChange: -11.3, position: 2.88, positionChange: -0.68 },
      { query: 'hot tub accessories canada', clicks: 24, clicksChange: -22, impressions: '427', impressionsChange: 124, ctr: '5.6%', ctrChange: -9.6, position: 1.69, positionChange: 0.63 },
      { query: 'hot tub chemicals', clicks: 23, clicksChange: -26, impressions: '3.82K', impressionsChange: -3290, ctr: '0.6%', ctrChange: 0.1, position: 9.65, positionChange: 13.49 },
      { query: 'hot tub supplies canada', clicks: 23, clicksChange: -12, impressions: '421', impressionsChange: 72, ctr: '5.5%', ctrChange: -4.6, position: 2.15, positionChange: 0.2 },
      { query: 'hot tub store canada', clicks: 21, clicksChange: 3, impressions: '82', impressionsChange: 15, ctr: '25.6%', ctrChange: 7.1, position: 1, positionChange: 0 },
      { query: 'stabilizer for hot tub', clicks: 20, clicksChange: -13, impressions: '231', impressionsChange: 7, ctr: '8.7%', ctrChange: -5.6, position: 2.32, positionChange: 0.52 },
      { query: 'hot tub drain hose', clicks: 19, clicksChange: 4, impressions: '412', impressionsChange: 25, ctr: '4.6%', ctrChange: 0.7, position: 4.22, positionChange: -1.7 },
      { query: 'spa dragon', clicks: 19, clicksChange: -21, impressions: '453', impressionsChange: 480, ctr: '4.2%', ctrChange: 0.1, position: 5.02, positionChange: -0.4 },
      { query: 'visscher gazebo replacement parts', clicks: 19, clicksChange: -5, impressions: '134', impressionsChange: -21, ctr: '14.2%', ctrChange: -1.3, position: 2.31, positionChange: 0.49 },
      { query: 'zorbie hot tub sponge', clicks: 19, clicksChange: 13, impressions: '630', impressionsChange: 396, ctr: '3%', ctrChange: 0.5, position: 5.07, positionChange: 0.66 },
      { query: 'hot tub cover', clicks: 18, clicksChange: -222, impressions: '2.87K', impressionsChange: -4720, ctr: '0.6%', ctrChange: -2.5, position: 12.36, positionChange: 4.36 },
      { query: 'hot tub covers', clicks: 17, clicksChange: -201, impressions: '2.09K', impressionsChange: -4460, ctr: '0.8%', ctrChange: -2.5, position: 17.3, positionChange: 7.9 },
      { query: 'hot tub covers near me', clicks: 17, clicksChange: -20, impressions: '889', impressionsChange: -5, ctr: '1.9%', ctrChange: -2.2, position: 9.35, positionChange: 4.12 },
      { query: 'jacuzzi hot tub parts', clicks: 17, clicksChange: 2, impressions: '916', impressionsChange: 640, ctr: '1.9%', ctrChange: -3.6, position: 21.7, positionChange: 10.56 },
      { query: 'spa stabilizer', clicks: 17, clicksChange: -88, impressions: '585', impressionsChange: -107, ctr: '2.9%', ctrChange: -19.1, position: 2.53, positionChange: 1.23 },
      { query: 'spaguard', clicks: 17, clicksChange: -4, impressions: '856', impressionsChange: 13, ctr: '2%', ctrChange: -0.4, position: 18.73, positionChange: 0.51 },
      { query: 'www.hottubstore.ca', clicks: 17, clicksChange: -21, impressions: '69', impressionsChange: 2, ctr: '24.6%', ctrChange: -32.1, position: 1, positionChange: 0 },
      { query: 'hot tub cover sale', clicks: 15, clicksChange: -16, impressions: '501', impressionsChange: 98, ctr: '3%', ctrChange: -4.7, position: 8.56, positionChange: 4.71 },
      { query: 'hot tub parts', clicks: 15, clicksChange: -42, impressions: '2.5K', impressionsChange: -611, ctr: '0.6%', ctrChange: -1.2, position: 10.79, positionChange: 2.72 },
      { query: 'jacuzzi chemicals', clicks: 15, clicksChange: -39, impressions: '1.04K', impressionsChange: -453, ctr: '1.4%', ctrChange: -7.8, position: 15.07, positionChange: 6.98 },
      { query: 'jacuzzi hot tub parts canada', clicks: 15, clicksChange: 8, impressions: '59', impressionsChange: 5, ctr: '25.4%', ctrChange: 14.5, position: 1.12, positionChange: 0.23 },
      { query: 'spa boss', clicks: 15, clicksChange: 6, impressions: '563', impressionsChange: 89, ctr: '2.7%', ctrChange: 0.8, position: 2.36, positionChange: 2.36 },
      { query: 'what is ppm stabilizer in hot tub', clicks: 15, clicksChange: 4, impressions: '133', impressionsChange: 11, ctr: '11.3%', ctrChange: 3.3, position: 1.28, positionChange: -1.11 },
      { query: 'hard water in hot tub', clicks: 14, clicksChange: -10, impressions: '300', impressionsChange: 47, ctr: '4.7%', ctrChange: -3, position: 4.06, positionChange: -0.65 },
      { query: 'jacuzzi hot tub chemicals', clicks: 14, clicksChange: -14, impressions: '168', impressionsChange: 41, ctr: '8.3%', ctrChange: -13.7, position: 3.63, positionChange: 0.52 },
      { query: 'jacuzzi hot tub cover', clicks: 14, clicksChange: -12, impressions: '385', impressionsChange: -240, ctr: '3.6%', ctrChange: -0.5, position: 4.09, positionChange: 20.96 },
      { query: 'jacuzzi spa shock', clicks: 14, clicksChange: -12, impressions: '106', impressionsChange: 5, ctr: '13.2%', ctrChange: -12.5, position: 1.58, positionChange: -0.17 },
      { query: 'spaguard optimizer plus', clicks: 14, clicksChange: 0, impressions: '75', impressionsChange: 2, ctr: '18.7%', ctrChange: -0.5, position: 2.76, positionChange: 1.02 },
      { query: 'hot tub chlorine', clicks: 13, clicksChange: -7, impressions: '696', impressionsChange: 369, ctr: '1.9%', ctrChange: -0.5, position: 5.23, positionChange: 0.02 },
      { query: 'spa solution', clicks: 13, clicksChange: -4, impressions: '691', impressionsChange: -106, ctr: '1.9%', ctrChange: -0.3, position: 5.21, positionChange: 0.25 },
      { query: 'hot tub chemicals canada', clicks: 12, clicksChange: -1, impressions: '498', impressionsChange: 24, ctr: '2.4%', ctrChange: 0.1, position: 4.4, positionChange: 1.1 },
      { query: 'what is hot tub stabilizer', clicks: 12, clicksChange: 2, impressions: '157', impressionsChange: -70, ctr: '7.6%', ctrChange: 2.1, position: 1.43, positionChange: -1.09 },
      { query: 'what is stabilizer in a hot tub', clicks: 12, clicksChange: -10, impressions: '173', impressionsChange: -40, ctr: '6.9%', ctrChange: -4.3, position: 1.45, positionChange: -1.3 },
      { query: 'hot tub skirt replacement kits', clicks: 11, clicksChange: 3, impressions: '229', impressionsChange: 70, ctr: '4.8%', ctrChange: -0.2, position: 15.26, positionChange: -15.09 },
      { query: 'hot tube store', clicks: 11, clicksChange: 4, impressions: '109', impressionsChange: 71, ctr: '10.1%', ctrChange: -8.3, position: 8.6, positionChange: -4.78 },
      { query: 'sunrise spa parts', clicks: 11, clicksChange: 8, impressions: '134', impressionsChange: 28, ctr: '8.2%', ctrChange: 0.3, position: 6.03, positionChange: 2.03 },
      { query: 'bromine tablets for hot tub', clicks: 10, clicksChange: -10, impressions: '1.41K', impressionsChange: 701, ctr: '0.7%', ctrChange: -2.4, position: 8.49, positionChange: 1.07 },
      { query: 'stabilizer hot tub', clicks: 10, clicksChange: -5, impressions: '63', impressionsChange: 10, ctr: '15.9%', ctrChange: -4.2, position: 1.46, positionChange: 0.25 },
      { query: 'zorbie', clicks: 10, clicksChange: -51, impressions: '1.3K', impressionsChange: -233, ctr: '0.8%', ctrChange: -3.2, position: 5.7, positionChange: 1.5 },
      { query: 'hot tub parts online canada', clicks: 9, clicksChange: -7, impressions: '120', impressionsChange: 38, ctr: '7.5%', ctrChange: -5.1, position: 7.09, positionChange: 1.02 }
    ]
  },

  // AI Insights (Aug 1 - Oct 31, 2025 vs 2024)
  aiInsights: {
    totalSessions: 90,
    sessionsChange: 87,
    engagedSessions: 36,
    engagedSessionsChange: 34,
    sessionKeyEventRate: '7.8%',

    platforms: [
      { name: 'chatgpt.com', share: 93.3, sessionsChange: 82 },
      { name: 'copilot.microsoft.com', share: 3.3 },
      { name: 'gemini.google.com', share: 2.2 },
      { name: 'perplexity.ai', share: 1.1 }
    ],

    sourceBreakdown: [
      {
        name: 'chatgpt.com',
        users: 52,
        usersChange: 50,
        engagementRate: '39.3%',
        engagementChange: -10.7,
        sessions: 84,
        sessionsChange: 82,
        keyEvents: 7,
        keyEventsChange: 7
      },
      {
        name: 'gemini.google.com',
        users: 2,
        usersChange: null,
        engagementRate: '50%',
        engagementChange: null,
        sessions: 2,
        sessionsChange: null,
        keyEvents: 0,
        keyEventsChange: null
      },
      {
        name: 'perplexity.ai',
        users: 1,
        usersChange: null,
        engagementRate: '100%',
        engagementChange: null,
        sessions: 1,
        sessionsChange: null,
        keyEvents: 0,
        keyEventsChange: null
      },
      {
        name: 'copilot.microsoft.com',
        users: 0,
        usersChange: null,
        engagementRate: '33.3%',
        engagementChange: null,
        sessions: 3,
        sessionsChange: null,
        keyEvents: 0,
        keyEventsChange: null
      }
    ]
  },

  // Technical SEO Issues (Site Audit Data)
  technicalSEO: {
    siteHealth: {
      score: 74,
      crawledPages: 1472,
      breakdown: {
        healthy: 4,
        broken: 53,
        haveIssues: 1367,
        redirected: 31,
        blocked: 17
      }
    },
    totals: {
      errors: 244,
      warnings: 4486,
      notices: 6716
    },
    errors: [
      { issue: 'Internal links are broken', count: 99 },
      { issue: 'Pages returned 4XX status code', count: 51 },
      { issue: 'Pages have duplicate meta descriptions', count: 37 },
      { issue: 'Structured data items are invalid', count: 29 },
      { issue: 'Issues with duplicate title tags', count: 17 },
      { issue: 'Pages have duplicate content issues', count: 9 },
      { issue: 'Page could not be crawled (DNS resolution issue)', count: 1 }
    ],
    warnings: [
      { issue: 'Pages have low text-HTML ratio', count: 1365 },
      { issue: 'Outgoing internal links contain nofollow attribute', count: 1365 },
      { issue: 'Issues with blocked internal resources in robots.txt', count: 1365 },
      { issue: 'Pages have too much text within the title tags', count: 304 },
      { issue: 'Pages do not have meta descriptions', count: 68 },
      { issue: 'Pages do not have an H1 heading', count: 11 },
      { issue: 'Pages have too many parameters in their URLs', count: 5 },
      { issue: 'External link is broken', count: 1 },
      { issue: 'External image is broken', count: 1 },
      { issue: 'Link on HTTPS pages leads to an HTTP page', count: 1 }
    ],
    notices: [
      { issue: 'Outgoing external links contain nofollow attributes', count: 2730 },
      { issue: 'Issues with blocked external resources in robots.txt', count: 2730 },
      { issue: 'Pages need more than 3 clicks to be reached', count: 500 },
      { issue: 'Pages have only one incoming internal link', count: 321 },
      { issue: 'URLs with a permanent redirect', count: 303 },
      { issue: 'Orphaned pages in sitemaps', count: 76 },
      { issue: 'Links on this page have no anchor text', count: 21 },
      { issue: 'Pages are blocked from crawling', count: 17 },
      { issue: 'Links have non-descriptive anchor text', count: 12 },
      { issue: 'Pages require content optimization', count: 3 },
      { issue: 'Pages have more than one H1 tag', count: 2 },
      { issue: 'robots.txt not found', count: 1 }
    ]
  },

  // Sitemap Analysis
  sitemap: {
    summary: {
      totalPages: 1266,
      lastUpdate: 'November 13, 2025',
      domain: 'https://www.hottubstore.ca'
    },
    pageDistribution: [
      { type: 'Product Pages', count: 1024, percentage: 80.9 },
      { type: 'Collection Pages', count: 184, percentage: 14.5 },
      { type: 'Blog/Educational', count: 42, percentage: 3.3 },
      { type: 'Static Pages', count: 16, percentage: 1.3 }
    ],
    contentCategories: [
      {
        name: 'Water Care & Chemicals',
        focus: 'Primary',
        items: ['Sanitizers', 'Oxidizers/Shock', 'Balancers', 'Clarifiers', 'Surface Cleaners', 'Water Testing', 'Bundles']
      },
      {
        name: 'Filtration Systems',
        focus: 'Secondary',
        items: ['Jacuzzi Filters', 'Sundance Filters', 'Nordic Hot Tub Filters', 'Swim Spa Filters', 'Filter Cleaners', 'Filter Bags']
      },
      {
        name: 'Accessories & Parts',
        focus: 'Secondary',
        items: ['Hot Tub Covers', 'Smart Covers', 'Remote Monitoring', 'Replacement Parts', 'Tools & Equipment']
      },
      {
        name: 'Premium Products',
        focus: 'Tertiary',
        items: ['Sauna Equipment', 'Swim Spa Products', 'Smart Technology', 'Therapy Accessories']
      }
    ],
    technicalSEO: {
      urlStructure: 'Excellent',
      urlPatterns: [
        { type: 'Collections', pattern: '/collections/{category-name}' },
        { type: 'Products', pattern: '/products/{product-name}' },
        { type: 'Pages', pattern: '/pages/{page-name}' },
        { type: 'Blog', pattern: '/blogs/learn/{article-name}' }
      ],
      priorityDistribution: [
        { type: 'Homepage', priority: '1.0', level: 'Highest' },
        { type: 'Collections', priority: '0.8', level: 'High' },
        { type: 'Products', priority: '0.64-0.32', level: 'Medium to Low' },
        { type: 'Blog Content', priority: '0.512', level: 'Medium' }
      ],
      updateFrequency: 'Daily (98% of content)'
    },
    multimedia: {
      videos: {
        count: 31,
        durationRange: '20-154 seconds',
        platform: 'YouTube',
        focus: ['Product demonstrations', 'Installation guides', 'Maintenance tutorials', 'Equipment explanations']
      },
      images: {
        count: 27637,
        features: ['Multi-size variants', 'Proper alt text', 'CDN delivery', 'Brand consistency']
      }
    },
    brandPartnerships: [
      { name: 'Jacuzzi', description: 'Premium hot tub brand (largest inventory)' },
      { name: 'Sundance', description: 'Mid-range spa systems' },
      { name: 'Nordic', description: 'Cold climate specialists' },
      { name: 'SpaGuard', description: 'Chemical maintenance products' },
      { name: 'Smartop', description: 'Advanced cover technology' }
    ],
    strengths: [
      'Comprehensive Product Coverage - 1,000+ indexed products',
      'Educational Content - Video tutorials and blog articles',
      'Clean URL Structure - SEO-friendly naming conventions',
      'Regular Updates - Daily content refresh',
      'Rich Media Integration - Videos and optimized images',
      'Brand Authority - Official dealer relationships',
      'Mobile Optimization - Responsive image variants'
    ],
    opportunities: [
      'Blog Content Expansion - Only 42 educational articles',
      'Category Page Optimization - Expand collection descriptions',
      'Local SEO - Limited location-specific content',
      'Schema Markup - Enhance product structured data'
    ],
    sitemapFiles: [
      { name: 'Main Sitemap', file: 'sitemap_4630210.xml', path: '/09-raw-data/sitemaps/sitemap_4630210.xml', content: '1,266 URLs' },
      { name: 'Image Sitemap', file: 'sitemap_4630210_images.xml', path: '/09-raw-data/sitemaps/sitemap_4630210_images.xml', content: '27,637 images' },
      { name: 'Video Sitemap', file: 'sitemap_4630210_video.xml', path: '/09-raw-data/sitemaps/sitemap_4630210_video.xml', content: '31 videos' },
      { name: 'RSS Feed', file: 'feed_rss.xml', path: '/09-raw-data/sitemaps/feed_rss.xml', content: 'Blog content' },
      { name: 'URL List', file: 'urllist.txt', path: '/09-raw-data/sitemaps/urllist.txt', content: 'Complete inventory' }
    ]
  },

  // Site Performance (Retained from Nov 14 Audit)
  performance: {
    pageSpeed: {
      mobile: { score: 57, status: 'poor', lcp: 15.8 },
      desktop: { score: 76, status: 'needs-improvement', lcp: 2.1 }
    },

    optimizationOpportunities: [
      { opportunity: 'Image Optimization', savings: '331KB', impact: 'High', time: '2.1s' },
      { opportunity: 'Eliminate Render-Blocking Resources', savings: '300ms', impact: 'High', time: '300ms' },
      { opportunity: 'Remove Unused JavaScript', savings: '691KB', impact: 'High', time: '1.4s' },
      { opportunity: 'Properly Size Images', savings: '127KB', impact: 'Medium', time: '640ms' },
      { opportunity: 'Enable Text Compression', savings: '89KB', impact: 'Medium', time: '450ms' }
    ],

    coreWebVitals: [
      { metric: 'LCP (Mobile)', value: '15.8s', target: '<2.5s', status: 'poor' },
      { metric: 'LCP (Desktop)', value: '2.1s', target: '<2.5s', status: 'good' },
      { metric: 'FID', value: '8ms', target: '<100ms', status: 'good' },
      { metric: 'CLS', value: '0.02', target: '<0.1', status: 'good' }
    ]
  },

  // Site Structure (Retained/Updated)
  siteStructure: {
    overview: {
      totalPages: 1266,
      productPages: 1024,
      collectionPages: 184,
      blogPosts: 22,
      staticPages: 36
    },

    mediaAssets: {
      images: 27637,
      videos: 31,
      avgImagesPerPage: 21.8
    },

    pageDistribution: [
      { category: 'Product Pages', count: 1024, percentage: 80.9 },
      { category: 'Collection Pages', count: 184, percentage: 14.5 },
      { category: 'Static Pages', count: 36, percentage: 2.8 },
      { category: 'Blog Posts', count: 22, percentage: 1.7 }
    ]
  },

  // Action Plan (Updated)
  actionPlan: {
    phase1: {
      name: 'Emergency Fixes',
      timeline: 'Week 1',
      priority: 'Critical',
      actions: [
        { task: 'Remove nofollow from all internal links', effort: '2-4 hours', impact: 'Critical', status: 'pending' },
        { task: 'Optimize mobile images (compress to WebP)', effort: '4-6 hours', impact: 'Critical', status: 'pending' },
        { task: 'Fix 99 broken internal links', effort: '3-5 hours', impact: 'High', status: 'pending' },
        { task: 'Resolve 51 4xx errors', effort: '2-3 hours', impact: 'High', status: 'pending' }
      ],
      expectedOutcome: 'Improve crawlability and user experience immediately'
    },

    phase2: {
      name: 'Revenue Recovery',
      timeline: 'Week 2-3',
      priority: 'High',
      actions: [
        { task: 'Analyze checkout flow drop-offs', effort: '5-10 hours', impact: 'High', status: 'pending' },
        { task: 'Scale PMAX Primary Product campaigns', effort: 'Ongoing', impact: 'High', status: 'pending' },
        { task: 'Implement lazy loading for images', effort: '3-4 hours', impact: 'High', status: 'pending' },
        { task: 'Remove unused JavaScript', effort: '4-6 hours', impact: 'High', status: 'pending' }
      ],
      expectedOutcome: 'Recover lost revenue and improve conversion rates'
    },

    phase3: {
      name: 'Growth Acceleration',
      timeline: 'Month 2-3',
      priority: 'Medium',
      actions: [
        { task: 'Expand content for "hot tub parts" keywords', effort: '10-15 hours', impact: 'Medium', status: 'pending' },
        { task: 'Build backlinks from industry sites', effort: 'Ongoing', impact: 'Medium', status: 'pending' },
        { task: 'Implement structured data markup', effort: '4-6 hours', impact: 'Medium', status: 'pending' }
      ],
      expectedOutcome: 'Sustainable organic traffic growth'
    }
  },
  // Blog Performance (from CSV audit)
  blogPerformance: {
    stats: {
      totalPosts: 23,
      topPerformers: 6,
      middlePerformers: 9,
      lowPerformers: 7,
      nonRanking: 1
    },

    posts: [
      {
        url: 'https://www.hottubstore.ca/blogs/learn/what-is-the-stabilizer-reading-on-my-test-strips',
        title: 'What is the stabilizer reading on my test strips?',
        published: 'June 6, 2023',
        theme: 'Water Care',
        ranking: true,
        traffic: 103,
        keywords: 85,
        topKeyword: 'Hot tub stabilizer',
        position: null,
        quality: 5,
        bucket: 'Top',
        action: 'Keep',
        priority: 'High',
        notes: 'Strong performer'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/6-easy-steps-to-control-hard-water',
        title: '6 Easy Steps to Control Hard Water',
        published: 'November 16, 2020',
        theme: 'Water Care',
        ranking: true,
        traffic: 31,
        keywords: 96,
        topKeyword: 'control hard water',
        position: 4,
        quality: 5,
        bucket: 'Top',
        action: 'Keep',
        priority: 'High',
        notes: 'Strong performer'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/what-causes-green-hot-tub-water-and-how-to-fix-it',
        title: 'What causes green hot tub water and how to fix it',
        published: 'December 6, 2022',
        theme: 'Water Care',
        ranking: true,
        traffic: 26,
        keywords: 34,
        topKeyword: 'hot tub water green',
        position: 7,
        quality: 5,
        bucket: 'Top',
        action: 'Keep',
        priority: 'High',
        notes: 'Strong performer'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/what-is-biofilm-and-how-to-prevent-it',
        title: 'What is biofilm and how to prevent it',
        published: 'December 6, 2022',
        theme: 'Water Care',
        ranking: true,
        traffic: 22,
        keywords: 48,
        topKeyword: 'hot tub slime',
        position: 5,
        quality: 4,
        bucket: 'Top',
        action: 'Improve',
        priority: 'High',
        notes: 'Strong performer, strengthen with visuals'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/hot-tub-line-flush-why-it-matters-and-how-to-clean-hidden-plumbing-buildup-2025',
        title: 'Hot Tub Line Flush: Why It Matters and How to Clean Hidden Plumbing Buildup (2025)',
        published: 'August 7, 2025',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 12,
        topKeyword: 'hot tub flush',
        position: 21,
        quality: 4,
        bucket: 'Top',
        action: 'Keep',
        priority: 'Medium',
        notes: 'Strong performer'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/5-signs-your-waters-in-trouble',
        title: "5 Signs your Water's in Trouble",
        published: 'May 30, 2024',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 4,
        topKeyword: 'signs of biofilm in hot tub',
        position: 25,
        quality: 4,
        bucket: 'Top',
        action: 'Keep',
        priority: 'Medium',
        notes: 'Strong performer, only 4 keywords'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/chlorine-vs-bromine-which-is-right-for-you',
        title: 'Chlorine vs Bromine: Which is Right for You?',
        published: 'May 30, 2024',
        theme: 'Water Care',
        ranking: true,
        traffic: 3,
        keywords: 51,
        topKeyword: 'bromine vs chlorine spa',
        position: 10,
        quality: 4,
        bucket: 'Middle',
        action: 'Improve',
        priority: 'High',
        notes: 'Ranks #10 for bromine vs chlorine spa. High potential to rank top 3 and drive sanitizer sales.'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/how-to-balance-your-water',
        title: 'How to Balance Your Water',
        published: 'January 1, 2021',
        theme: 'Water Care',
        ranking: true,
        traffic: 0,
        keywords: 14,
        topKeyword: 'balancing hot tub water',
        position: 59,
        quality: 4,
        bucket: 'Middle',
        action: 'Improve',
        priority: 'High',
        notes: 'Foundational topic with huge search demand. Major upside for water care sales'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/white-flakes-in-hot-tub',
        title: 'What causes white flakes in a hot tub and how to get rid of it',
        published: 'December 6, 2022',
        theme: 'Water Care',
        ranking: true,
        traffic: 0,
        keywords: 16,
        topKeyword: 'white flakes in hot tub',
        position: 21,
        quality: 4,
        bucket: 'Middle',
        action: 'Improve',
        priority: 'High',
        notes: 'Ranks #21 for "white flakes in hot tub"'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/how-to-drain-and-refill-a-hot-tub-complete-step-by-step-guide-2025',
        title: 'How to Drain and Refill a Hot Tub: Complete Step-by-Step Guide (2025)',
        published: 'August 7, 2025',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 10,
        topKeyword: 'how to refill a hot tub',
        position: 53,
        quality: 4,
        bucket: 'Middle',
        action: 'Keep',
        priority: 'Medium',
        notes: '10 keywords, good maintenance topic, refresh with cleaner step-by-step structure'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/beware-of-fake-uv-c-bulbs',
        title: 'Beware of Fake UV-C Bulbs',
        published: 'May 29, 2024',
        theme: 'Water Care',
        ranking: true,
        traffic: 0,
        keywords: 3,
        topKeyword: 'hot tub uv light',
        position: 46,
        quality: 3,
        bucket: 'Middle',
        action: 'Keep',
        priority: 'Medium',
        notes: 'Good CTAs, useful content'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/new-jacuzzi-owner-read-this',
        title: 'New Jacuzzi Owner? Read This',
        published: 'May 30, 2024',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 3,
        topKeyword: 'hot tub modes',
        position: 19,
        quality: 3,
        bucket: 'Middle',
        action: 'Improve',
        priority: 'Medium',
        notes: 'Only 3 ranking keywords, needs optimization. Add more complete "new owner checklist"'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/everything-you-need-to-know-about-hot-tub-rash',
        title: 'Everything You Need to Know About Hot Tub Rash',
        published: 'November 5, 2019',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 49,
        topKeyword: 'chemical rash from hot tub',
        position: 81,
        quality: 2,
        bucket: 'Middle',
        action: 'Keep',
        priority: 'Medium',
        notes: ''
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/hot-tub-maintenance-your-complete-care-routine-guide-2025',
        title: 'Hot Tub Maintenance: Your Complete Care Routine Guide (2025)',
        published: 'August 6, 2025',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 1,
        topKeyword: 'weekly hot tub maintenance',
        position: 36,
        quality: 4,
        bucket: 'Middle',
        action: 'Keep',
        priority: 'Medium',
        notes: 'Strong performer'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/how-to-drain-and-refill-a-hot-tub-complete-step-by-step-guide-2025',
        title: 'How to Drain and Refill a Hot Tub: Complete Step-by-Step Guide',
        published: 'August 7, 2025',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 10,
        topKeyword: 'Draining and refilling hot tub',
        position: null,
        quality: 4,
        bucket: 'Low',
        action: 'Improve',
        priority: 'High',
        notes: 'High importance maintenance topic, rankings for 10 keywords but no traffic. Needs stronger intro, CTAs, internal links.'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/how-to-measure-your-hot-tub-cover',
        title: 'How to Measure Your Hot Tub Cover',
        published: 'January 20, 2021',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 3,
        topKeyword: 'How to measure hot tub cover',
        position: 61,
        quality: 3,
        bucket: 'Low',
        action: 'Improve',
        priority: 'High',
        notes: 'High value cover topic with strong keyword volume but ranks poorly.'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/hot-tub-water-chemistry-in-10-minutes',
        title: 'Hot Tub Water Chemistry in 10 Minutes',
        published: 'May 29, 2024',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 3,
        topKeyword: 'hot tub cloudy water',
        position: 10,
        quality: 2,
        bucket: 'Low',
        action: 'Rewrite',
        priority: 'High',
        notes: 'Google is ranking this post for "hot tub cloudy water", not chemistry topics. Article lacks depth and intent alignment. Rewrite into complete water chemistry guide'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/hot-tub-chemistry-how-to-test-adjust-your-water-for-perfect-balance-2025',
        title: 'Hot Tub Chemistry: How to Test & Adjust Your Water for Perfect Balance (2025)',
        published: 'August 6, 2025',
        theme: 'Water Care',
        ranking: true,
        traffic: 0,
        keywords: 9,
        topKeyword: 'balancing hot tub water',
        position: 72,
        quality: 3,
        bucket: 'Low',
        action: 'Rewrite',
        priority: 'High',
        notes: 'Important water chemistry topic, weak performance. High opportunity to boost chemical sales.'
      },
      {
        url: 'https://www.wellnessshop.ca/blog/why-is-my-hot-tub-water-cloudy/',
        title: 'Why is My Hot Tub Water Cloudy?',
        published: 'February 1, 2020',
        theme: 'Water Care',
        ranking: true,
        traffic: 0,
        keywords: 28,
        topKeyword: 'why is my hot tub water cloudy',
        position: 95,
        quality: 3,
        bucket: 'Middle',
        action: 'Rewrite',
        priority: 'High',
        notes: '28 keywords but all rank poorly. Refresh with step-by-step fixes, visuals, CTAs to clarifiers, filter cleaner, shock, test strips.'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/how-to-prevent-your-hot-tub-from-freezing-in-winter',
        title: 'How to prevent your hot tub from freezing in winter',
        published: 'December 6, 2022',
        theme: 'How-To',
        ranking: true,
        traffic: 0,
        keywords: 1,
        topKeyword: 'should I empty my hot tub in winter',
        position: 6,
        quality: 3,
        bucket: 'Low',
        action: 'Improve',
        priority: 'Medium',
        notes: 'Low keyword count, search demand low. Try turn into long-form guide covering multiple winter issues.'
      },
      {
        url: 'https://www.wellnessshop.ca/blog/hot-tub-fragrances/',
        title: 'Hot Tub Aromatherapy – Relax With Hot Tub Fragrances',
        published: 'November 4, 2019',
        theme: 'Wellness',
        ranking: true,
        traffic: 0,
        keywords: 1,
        topKeyword: 'jacuzzi fragrance',
        position: 73,
        quality: 2,
        bucket: 'Low',
        action: 'Improve',
        priority: 'Medium',
        notes: 'Only 1 keyword ranking, Google has no clear topic match'
      },
      {
        url: 'https://www.wellnessshop.ca/blog/maintain-your-spa-filter/',
        title: 'How to Properly Maintain Your Spa Filter',
        published: 'December 9, 2019',
        theme: 'Filters',
        ranking: false,
        traffic: 0,
        keywords: 1,
        topKeyword: 'how often to clean a hot tub filter',
        position: 68,
        quality: 2,
        bucket: 'Low',
        action: 'Rewrite',
        priority: 'High',
        notes: 'Only 1 keyword ranking, important maintenance topic tied to filter and cleaner sales'
      },
      {
        url: 'https://www.hottubstore.ca/blogs/learn/what-filter-do-i-need-for-my-hot-tub-or-all-season-pool',
        title: 'What filter do I need for my hot tub or all season pool?',
        published: 'December 6, 2022',
        theme: 'How-To',
        ranking: false,
        traffic: 0,
        keywords: 1,
        topKeyword: 'hot tub filters by size',
        position: null,
        quality: 4,
        bucket: 'Middle',
        action: 'Improve',
        priority: 'Medium',
        notes: 'Needs to readjust for keywords, restructure blog to rank keywords higher'
      }
    ]
  },

  // Data Discrepancy Note
  dataDiscrepancy: {
    title: 'Data Discrepancy Analysis',
    description: 'There is a significant divergence between Google Search Console (GSC) and GA4 data.',
    points: [
      'GSC shows Clicks INCREASED (+57%) and Impressions INCREASED (+238%).',
      'GA4 shows Organic Users DECREASED (-72.5%).',
      'Conclusion: This indicates a massive TRACKING FAILURE in GA4, likely due to cookie consent rejection or URL parameter stripping. Organic traffic is actually UP (per GSC), but GA4 is misclassifying it as Direct traffic (which is up +35.9%).'
    ]
  }
};
