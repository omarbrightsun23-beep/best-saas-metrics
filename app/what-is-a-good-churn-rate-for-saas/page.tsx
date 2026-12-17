import type { Metadata } from 'next';
import Link from 'next/link';
import HeaderNav from '@/src/components/HeaderNav';
import Footer from '@/src/components/Footer';
import { SUB_NICHES } from '@/src/data/niches';

const pageTitle = 'What Is a Good Churn Rate for SaaS? Benchmarks by MRR Band and ARPU — Monthly vs Annual Done Right';
const pageDescription =
  'Good SaaS churn depends on your MRR band: 6.5% monthly under $10K MRR to 2.5% at $500K+ (NorthMetric). Monthly vs annual, converted correctly.';
const canonical = 'https://bestsaasmetrics.com/what-is-a-good-churn-rate-for-saas';
const heroImage = 'https://bestsaasmetrics.com/images/good-churn-rate-saas-hero.webp';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical },
  openGraph: {
    title: `${pageTitle} | Best SaaS Metrics`,
    description: pageDescription,
    url: canonical,
    type: 'article',
    siteName: 'Best SaaS Metrics',
    images: [{ url: heroImage, width: 1200, height: 800, alt: 'Laptop on a bright office desk showing abstract flowing curves with no readable numbers, beside a calendar and coffee cup' }],
  },
  twitter: { card: 'summary_large_image', title: `${pageTitle} | Best SaaS Metrics`, description: pageDescription, images: [heroImage] },
};

const faqs = [
  { question: 'What is the average SaaS churn rate?', answer: 'There is no honest single average. On NorthMetric\u2019s 2026 data, median monthly customer churn runs from 6.5% (under $10K MRR) to 2.5% ($500K+ MRR). On Baremetrics Open Benchmarks (a smaller, self-serve-skewed population, October 2026), monthly user churn runs 5.8\u20138.4% by ARPU cohort. Recurly\u2019s median for SaaS is 3.22% \u2014 but that figure is annual. State your population and your clock, or the average means nothing.' },
  { question: 'Is 5% churn good or bad?', answer: 'At 5% monthly, it beats the median under $10K MRR and is a bottom-quartile result at $50K\u2013$500K MRR; compounded, it is 46.0% annual. At 5% annual (about 0.43% monthly), it would be an exceptional result for almost any self-serve business. The question cannot be answered until the clock is named.' },
  { question: 'Should I aim for under 1% churn?', answer: 'Under 1% monthly is the top-quartile line only at $500K+ MRR in NorthMetric\u2019s data, and it is Baremetrics\u2019 guidance for enterprise products. For a seed-stage company, the realistic first target is your band\u2019s median, then its top quartile \u2014 in that order.' },
];

const conversionRows = [
  { monthly: '0.5% monthly', annual: '5.8% annual', times12: '6.0% annual', error: '+0.2 pts' },
  { monthly: '1.0% monthly', annual: '11.4% annual', times12: '12.0% annual', error: '+0.6 pts' },
  { monthly: '2.0% monthly', annual: '21.5% annual', times12: '24.0% annual', error: '+2.5 pts' },
  { monthly: '2.5% monthly', annual: '26.2% annual', times12: '30.0% annual', error: '+3.8 pts' },
  { monthly: '3.5% monthly', annual: '34.8% annual', times12: '42.0% annual', error: '+7.2 pts' },
  { monthly: '5.0% monthly', annual: '46.0% annual', times12: '60.0% annual', error: '+14.0 pts' },
  { monthly: '6.5% monthly', annual: '55.4% annual', times12: '78.0% annual', error: '+22.6 pts' },
];

const mrrRows = [
  { band: 'Seed — under $10K MRR', top: '4.0% monthly', median: '6.5% monthly', bottom: '9.0% monthly', annual: '55.4% annual' },
  { band: 'Early — $10K–$50K MRR', top: '2.0% monthly', median: '3.7% monthly', bottom: '5.5% monthly', annual: '36.4% annual' },
  { band: 'Growth — $50K–$100K MRR', top: '2.0% monthly', median: '3.5% monthly', bottom: '5.0% monthly', annual: '34.8% annual' },
  { band: 'Scale — $100K–$500K MRR', top: '1.5% monthly', median: '3.1% monthly', bottom: '4.5% monthly', annual: '31.5% annual' },
  { band: 'Enterprise — $500K+ MRR', top: '1.0% monthly', median: '2.5% monthly', bottom: '4.0% monthly', annual: '26.2% annual' },
];

const arpuRows = [
  { cohort: 'Under $10 ARPU', user: '6.2% monthly', revenue: '7.8% monthly' },
  { cohort: '$10–$25 ARPU', user: '5.8% monthly', revenue: '7.1% monthly' },
  { cohort: '$25–$50 ARPU', user: '8.3% monthly', revenue: '8.5% monthly' },
  { cohort: '$50–$100 ARPU', user: '8.4% monthly', revenue: '8.8% monthly' },
  { cohort: '$100–$250 ARPU', user: '7.4% monthly', revenue: '7.4% monthly' },
  { cohort: '$250 and up ARPU', user: '6.1% monthly', revenue: '5.6% monthly' },
];

export default function GoodChurnRatePage() {
  const defaultNiche = SUB_NICHES[0];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://bestsaasmetrics.com/what-is-a-good-churn-rate-for-saas#faq',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <HeaderNav selectedNiche={defaultNiche} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <nav className="text-xs text-slate-500 mb-3"><Link href="/" className="hover:text-indigo-600">Home</Link> &gt; <span>Good Churn Rate</span></nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">What Is a Good Churn Rate for SaaS? Benchmarks by MRR Band and ARPU — Monthly vs Annual Done Right</h1>
        <p className="text-slate-600 mt-4 leading-relaxed"><strong>Quick answer:</strong> there is no single good churn rate — there is a good rate <em>for your size</em>, measured on one clock. On NorthMetric&rsquo;s 2026 dataset (compiled April 2026, reviewed October 2026), median <strong>monthly</strong> customer churn is <strong>6.5%</strong> for companies under $10K MRR, falling to <strong>2.5% monthly</strong> above $500K MRR. At or below the median for your MRR band is good; at or below the top quartile (4.0% monthly under $10K MRR; 1.0% monthly above $500K MRR) is excellent. Every figure on this page is labelled monthly or annual, and annual figures are converted by compounding — never by multiplying by 12.</p>
        <img src="/images/good-churn-rate-saas-hero.webp" alt="Laptop on a bright office desk showing abstract flowing curves with no readable numbers, beside a calendar and coffee cup" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-8" width={1200} height={800} />

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The problem with almost every churn benchmark page</h2>
          <p className="text-slate-600 leading-relaxed">Search this question and you will be handed numbers that cannot all be true at once: &ldquo;average SaaS churn is 5%,&rdquo; &ldquo;average SaaS churn is 3.5% a month,&rdquo; &ldquo;good churn is under 5% a year.&rdquo; Most of those pages are not lying about their source. They are mixing two different clocks on the same page.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">The pattern, found repeatedly in the research behind this article:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>A page quotes a <strong>monthly</strong> logo churn figure (for example, a median of about 3.5% monthly for B2B SaaS) in one paragraph and an <strong>annual</strong> figure (for example, about 5% a year, or a median annual revenue churn around 12%) in the next, with no label telling you the clock changed. A reader who compares their own 4% <em>monthly</em> rate against a 5% <em>annual</em> &ldquo;good&rdquo; threshold concludes they are fine. They are not: 4% monthly compounds to 38.7% a year.</li>
            <li>The deep research for this site found a ranking page that contradicts itself in exactly this way — citing roughly 5.2% as an <em>annual</em> average churn on one page and 3.5% as a <em>monthly</em> figure elsewhere, as if the two described the same thing. They cannot: 3.5% monthly compounds to 34.8% annual.</li>
            <li>A second, quieter mix-up runs alongside the first: <strong>customer (logo) churn, revenue churn, and annual-plan subscriber churn</strong> are quoted interchangeably. Recurly&rsquo;s July 2026 network data, for example, reports a median <strong>annual</strong> total churn of just 3.22% for SaaS — a real figure, but it is an annual rate across a billing network heavy with established and annual-plan businesses. Placed next to a 3.5% <em>monthly</em> B2B median without labels, it makes the monthly company look thirty times worse than it may be, or the annual company look impossibly good.</li>
          </ul>
          <p className="text-slate-600 mt-6 leading-relaxed">This page takes the opposite approach: <strong>one consistent dataset per segment, every figure labelled, and every conversion shown.</strong> Where sources genuinely describe different populations, we say so instead of averaging them into a number that describes nobody.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Monthly vs annual: the only conversion that is correct</h2>
          <p className="text-slate-600 leading-relaxed">Churn compounds, because each month you lose a share of a smaller base. The conversion is:</p>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">Annual churn = 1 &minus; (1 &minus; monthly churn)^12<br />Monthly churn = 1 &minus; (1 &minus; annual churn)^(1/12)</code></div>
          <p className="text-slate-600 mt-6 leading-relaxed">Multiplying a monthly rate by 12 always overstates the annual rate, and the error grows with the rate. Here is the conversion done properly — every row verified:</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Monthly churn</th><th className="text-left px-4 py-3 font-bold">Annual churn (compounded, correct)</th><th className="text-left px-4 py-3 font-bold">Monthly × 12 (wrong)</th><th className="text-left px-4 py-3 font-bold">Error from × 12</th></tr></thead>
            <tbody>{conversionRows.map((row, i) => (<tr key={row.monthly} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.monthly}</td><td className="px-4 py-3 text-slate-600"><strong>{row.annual}</strong></td><td className="px-4 py-3 text-slate-600">{row.times12}</td><td className="px-4 py-3 text-slate-600">{row.error}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">Worked check, one row in full: at 5.0% monthly, the share still subscribed after 12 months is (1 &minus; 0.05)^12 = 0.95^12 &asymp; 0.540, so annual churn = 1 &minus; 0.540 = 0.460 = <strong>46.0% annual</strong> — not 60%. If a benchmark page gives you an annual figure that is exactly twelve times a monthly figure, it did the wrong sum. Run your own rate through our <Link href="/saas-churn-rate-calculator" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS churn rate calculator</Link> before comparing it with anything below.</p>
          <img src="/images/monthly-vs-annual-churn-conversion.webp" alt="Two abstract hourglasses side by side, one small and fast and one large and slow, illustrating monthly versus annual churn" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Benchmarks by MRR band — one dataset, monthly throughout</h2>
          <p className="text-slate-600 leading-relaxed">The table below uses a single source end to end — NorthMetric&rsquo;s 2026 SaaS churn benchmarks, compiled April 2026 and reviewed October 2026, grouped by MRR band — so the rows are comparable with each other. All rates are <strong>monthly customer (logo) churn</strong>; the annual column is our compounded conversion of the same median, using the formula above, and it matches the annual medians NorthMetric itself publishes.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Stage / MRR band</th><th className="text-left px-4 py-3 font-bold">Top quartile (monthly)</th><th className="text-left px-4 py-3 font-bold">Median (monthly)</th><th className="text-left px-4 py-3 font-bold">Bottom quartile (monthly)</th><th className="text-left px-4 py-3 font-bold">Median (annual, compounded)</th></tr></thead>
            <tbody>{mrrRows.map((row, i) => (<tr key={row.band} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.band}</td><td className="px-4 py-3 text-slate-600">{row.top}</td><td className="px-4 py-3 text-slate-600"><strong>{row.median}</strong></td><td className="px-4 py-3 text-slate-600">{row.bottom}</td><td className="px-4 py-3 text-slate-600">{row.annual}</td></tr>))}</tbody></table>
          </div>
          <img src="/images/churn-benchmarks-by-mrr-band.webp" alt="Abstract staircase illustration of a small startup desk growing step by step into a larger office team" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
          <p className="text-slate-600 mt-6 leading-relaxed">How to read it:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>&ldquo;Good&rdquo; means at or below your band&rsquo;s median, on the same clock.</strong> A 5% monthly rate beats the median under $10K MRR and sits at the bottom-quartile line between $50K and $100K MRR. The same number is good at one size and a warning at another — which is why any page that gives you one universal &ldquo;good churn&rdquo; number has already misled you.</li>
            <li><strong>The fall with size is the story.</strong> Median monthly churn drops from 6.5% to 2.5% across the bands. Early companies churn more because fit is unproven, customers are small, and one cancellation moves the rate. If you are early, judge progress by movement <em>within</em> your band, not by an enterprise threshold you were never going to meet yet.</li>
            <li><strong>Honest limit on this dataset:</strong> NorthMetric describes its source as internal and external databases of SaaS subscription data, grouped by MRR band, and publishes no sample sizes for these bands. Treat the table as the best single consistent guide available for this comparison — not as a census. That is exactly why this page does not blend it with other datasets mid-table.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Benchmarks by ARPU — a different cut, a different population</h2>
          <p className="text-slate-600 leading-relaxed">MRR band is not the only useful cut. Price per customer matters independently, because cheap plans sit on consumer cards and short commitments while expensive plans sit on contracts and finance teams. The second dataset on this page — kept separate, never blended with the table above — is Baremetrics Open Benchmarks, built from anonymised data from over 800 startups using Baremetrics, as displayed on 14 October 2026. All rates here are <strong>monthly</strong>.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">ARPU cohort</th><th className="text-left px-4 py-3 font-bold">Monthly user (logo) churn</th><th className="text-left px-4 py-3 font-bold">Monthly revenue churn</th></tr></thead>
            <tbody>{arpuRows.map((row, i) => (<tr key={row.cohort} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.cohort}</td><td className="px-4 py-3 text-slate-600">{row.user}</td><td className="px-4 py-3 text-slate-600">{row.revenue}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">Two things to notice, because both contradict the tidy story most benchmark pages tell:</p>
          <ol className="list-decimal pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>In this population, churn does not fall neatly as ARPU rises.</strong> The lowest monthly user churn is in the $10–$25 cohort (5.8% monthly) and the highest in the $50–$100 cohort (8.4% monthly). Baremetrics&rsquo; sample is its own customers — subscription businesses of every kind, not a B2B-only sample — and it skews to smaller, self-serve companies. That is a different population from NorthMetric&rsquo;s MRR bands and from enterprise B2B surveys, and its numbers are correspondingly higher across the board (5.8–8.4% monthly in every cohort).</li>
            <li><strong>Baremetrics&rsquo; own guidance sits below its own observed data.</strong> Baremetrics advises 3–5% monthly churn as good for SaaS selling to small businesses and under 1% monthly for enterprise products — yet every ARPU cohort in Open Benchmarks sits above 5% monthly user churn. Guidance is an aspiration; observed medians are a description. Do not confuse the two, and do not let a page quote the guidance as if it were the data.</li>
          </ol>
          <p className="text-slate-600 mt-6 leading-relaxed">The practical rule: pick <strong>one</strong> dataset whose population resembles yours — MRR band if you think in company size, ARPU cohort if you think in price point — and benchmark against that dataset alone, on its own clock.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Customer churn vs revenue churn: do not swap them mid-comparison</h2>
          <p className="text-slate-600 leading-relaxed">Both tables above separate the two, because they answer different questions. Customer churn counts accounts lost; revenue churn counts MRR lost to cancellations and downgrades, before expansion. If revenue churn runs <em>below</em> logo churn, your smaller customers are the ones leaving. If it runs <em>above</em>, larger accounts are leaving or cutting seats — the more expensive problem, even at the same logo rate. A &ldquo;good churn rate&rdquo; claim that does not say which of the two it means is not yet a claim you can use. The full set of retention benchmarks, including gross and net revenue retention, is on our <Link href="/saas-benchmarks" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">A worked self-check</h2>
          <p className="text-slate-600 leading-relaxed">A company at $75K MRR (Growth band) measures 42 customers lost from 1,200 at the start of the month.</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>Step 1: monthly logo churn = 42 &divide; 1,200 = <strong>3.5% monthly</strong>.</li>
            <li>Step 2: compare within the dataset — the Growth-band median is 3.5% monthly, the top quartile is 2.0% monthly. This company is exactly at its band median: typical, not good, not alarming.</li>
            <li>Step 3: convert correctly — 1 &minus; (1 &minus; 0.035)^12 = <strong>34.8% annual</strong>. If its board deck instead reports &ldquo;3.5% churn&rdquo; beside an annual benchmark of &ldquo;under 10% is good,&rdquo; the deck is comparing a month with a year. Fix the label before fixing the product.</li>
          </ul>
        </section>

        <section className="mt-10" id="faq">
          <h2 className="text-xl font-black text-slate-950 mb-4">Good SaaS churn rate: FAQs</h2>
          <div className="space-y-4">{faqs.map((faq) => (<div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs"><h3 className="font-bold text-slate-950 text-sm">{faq.question}</h3><p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p></div>))}</div>
        </section>

        <section className="mt-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 mb-3">Next steps</h2>
          <p className="text-slate-700 text-sm leading-relaxed">Measure your monthly logo and revenue churn for the last three months, convert any annual comparison with the compounding formula above, then run your figures through the <Link href="/saas-churn-rate-calculator" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS churn rate calculator</Link> and set them against the full <Link href="/saas-benchmarks" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> set — one dataset, one clock, your band.</p>
          <p className="text-slate-500 text-xs mt-4"><em>This article is general information about SaaS metrics and benchmarking methods. It is not financial, accounting or investment advice, and benchmark figures from third-party surveys describe their samples, not your company.</em></p>
          <p className="text-xs text-slate-500 mt-4">Last updated: November 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
