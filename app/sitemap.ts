import { MetadataRoute } from 'next';
import { SUB_NICHES } from '@/src/data/niches';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bestsaasmetrics.com';
  const currentDate = new Date().toISOString().split('T')[0];

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    // Dedicated Standalone Metric Calculators
    {
      url: `${baseUrl}/cac-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/saas-ltv-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/saas-churn-rate-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/saas-magic-number-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/saas-burn-multiple-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rule-of-40-calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Contact
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // SaaS Benchmarks 2026 hub
    {
      url: `${baseUrl}/saas-benchmarks`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Involuntary Churn guide
    {
      url: `${baseUrl}/involuntary-churn`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // CAC Payback Period Benchmarks guide
    {
      url: `${baseUrl}/cac-payback-period-benchmarks`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // How to Calculate Churn Rate guide
    {
      url: `${baseUrl}/how-to-calculate-churn-rate`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // SaaS Churn Benchmarks by ARR Band and ACV guide
    {
      url: `${baseUrl}/saas-churn-benchmarks-by-arr-and-acv`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // CAC Payback 16 vs 24 Months guide
    {
      url: `${baseUrl}/cac-payback-16-vs-24-months`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // NRR vs GRR guide
    {
      url: `${baseUrl}/nrr-vs-grr`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // AI SaaS Gross Margins guide
    {
      url: `${baseUrl}/ai-saas-gross-margins`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Burn Multiple guide
    {
      url: `${baseUrl}/burn-multiple`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Rule of 40 guide
    {
      url: `${baseUrl}/rule-of-40`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // What Is a Good Churn Rate for SaaS guide
    {
      url: `${baseUrl}/what-is-a-good-churn-rate-for-saas`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // LTV:CAC Ratio guide
    {
      url: `${baseUrl}/ltv-cac-ratio`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // SaaS Magic Number guide
    {
      url: `${baseUrl}/saas-magic-number`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // SaaS Quick Ratio and Net-New-MRR Waterfall guide
    {
      url: `${baseUrl}/saas-quick-ratio-mrr-waterfall`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // SaaS Benchmarks 2027 annual planning roundup
    {
      url: `${baseUrl}/saas-benchmarks-2027`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = SUB_NICHES.map((niche) => ({
    url: `${baseUrl}/${niche.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
