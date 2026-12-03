import type { Metadata } from 'next';
import Link from 'next/link';
import HeaderNav from '@/src/components/HeaderNav';
import Footer from '@/src/components/Footer';
import { SUB_NICHES } from '@/src/data/niches';

const pageTitle = 'NRR vs GRR: Formula, 2026 Benchmarks, and the Diagnostic That Matters';
const pageDescription =
  'GRR vs NRR explained: both formulas, 2026 medians (GRR 84–91%, NRR 102–103%), and the diagnostic that reveals expansion masking churn.';
const canonical = 'https://bestsaasmetrics.com/nrr-vs-grr';
const heroImage = 'https://bestsaasmetrics.com/images/nrr-vs-grr-retention-diverging-lines-hero.webp';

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
    images: [{ url: heroImage, width: 1200, height: 800, alt: 'Laptop showing abstract SaaS retention charts with two diverging lines, one rising and one falling' }],
  },
  twitter: { card: 'summary_large_image', title: `${pageTitle} | Best SaaS Metrics`, description: pageDescription, images: [heroImage] },
};

const faqs = [
  { question: 'Can GRR be higher than NRR?', answer: 'No, not under the standard formulas. NRR is GRR plus expansion as a share of starting revenue, and expansion is zero or positive — so NRR is always equal to or greater than GRR for the same cohort and period. If a report shows GRR above NRR, the two figures were calculated on different cohorts, different periods, or with price increases classified inconsistently. Find the definition difference before using either number.' },
  { question: 'What is a good GRR and NRR in 2026?', answer: 'Against the 2026 surveys: annual median GRR runs from 84% (Aleph/Benchmarkit, mixed B2B SaaS and AI-native sample) to 91% (SaaS Capital, bootstrapped $3M–$20M ARR), and median NRR from 102% to 103% in the same sources. A GRR above 90% with NRR above 105% is strong for most B2B segments; low-ACV and product-led businesses should benchmark against their own motion and ACV cuts, where median GRR can be near 79–80%.' },
  { question: 'Should I report GRR or NRR to the board?', answer: 'Both, plus the gap. NRR is the number investors ask for because it captures land-and-expand. GRR is the number that tells you whether the foundation is sound. Reporting NRR alone lets expansion hide a deteriorating base for quarters at a time — the exact failure this article describes.' },
  { question: 'How often should GRR and NRR be calculated?', answer: 'Annually for benchmark comparability, quarterly for management. Monthly figures are noisy for all but the largest bases, and a monthly figure must never be compared with the annual medians in this article.' },
];

const comparisonRows = [
  { label: 'Counts', grr: 'Churn and contraction only', nrr: 'Churn, contraction and expansion' },
  { label: 'Ignores', grr: 'All expansion revenue', nrr: 'Nothing from the existing base' },
  { label: 'Ceiling', grr: '100% — cannot exceed it', nrr: 'No ceiling — can exceed 100%' },
  { label: 'Question it answers', grr: '"How much of what we had did we keep?"', nrr: '"Is the existing base worth more or less than a period ago?"' },
  { label: 'Also called', grr: 'Gross dollar retention', nrr: 'Net dollar retention (NDR)' },
];

const benchmarkRows = [
  { source: 'SaaS Capital, 2026 survey of 1,000+ private B2B SaaS companies', cohort: 'Bootstrapped, $3M–$20M ARR', grr: '91%', nrr: '103%', also: '90th percentile: GRR 100%, NRR 117.9%' },
  { source: 'Aleph / Benchmarkit, 2026 SaaS & AI Performance Benchmarks (full-year 2025 actuals, 342 companies)', cohort: 'B2B SaaS and AI-native, all sizes in the sample', grr: '84%', nrr: '102%', also: 'GRR by motion: sales-led 88%, hybrid 80%, product-led 79%' },
  { source: 'Benchmarkit, 2025 survey (FY2024 data)', cohort: 'All private B2B SaaS', grr: '~88%', nrr: '~101%', also: 'GRR down from ~90% in 2022' },
];

const decisionRows = [
  { pattern: 'GRR stable or rising, NRR above 100%', reading: 'Healthy: retention first, expansion on top', move: 'Protect it; document what the retained cohort has in common' },
  { pattern: 'GRR falling, NRR stable or above 100%', reading: 'Expansion masking churn — the diagnostic above', move: 'Split churn by segment and cohort month; find where the leak started' },
  { pattern: 'GRR falling, NRR falling below 100%', reading: 'The mask has slipped; the base is now shrinking', move: 'Retention is the emergency — expansion spend will not fix it' },
  { pattern: 'GRR high (95%+), NRR barely above GRR', reading: 'Retention is excellent but there is no expansion motion', move: 'Pricing, packaging and seat/usage expansion — a growth problem, not a leak' },
  { pattern: 'GRR low, NRR low, both stable for years', reading: 'Structural fit for your segment (common in low-ACV, product-led)', move: 'Benchmark against your ACV/motion cohort, not the headline medians' },
];

export default function NrrVsGrrPage() {
  const defaultNiche = SUB_NICHES[0];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://bestsaasmetrics.com/nrr-vs-grr#faq',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <HeaderNav selectedNiche={defaultNiche} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <nav className="text-xs text-slate-500 mb-3"><Link href="/" className="hover:text-indigo-600">Home</Link> &gt; <span>NRR vs GRR</span></nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">NRR vs GRR: Formula, 2026 Benchmarks, and the Diagnostic That Matters</h1>
        <p className="text-slate-600 mt-4 leading-relaxed"><strong>Quick answer:</strong> GRR (gross revenue retention) is the share of a cohort&rsquo;s starting revenue you keep after churn and downgrades, before any expansion — it can never exceed 100%. NRR (net revenue retention) adds expansion back in, so it can exceed 100%. In the 2026 surveys, annual medians sit at roughly <strong>GRR 84–91% and NRR 102–103%</strong>, depending on the cohort surveyed. Read them together, never alone: <strong>if NRR is 102% but GRR has fallen from 88% to 84%, expansion is masking churn</strong> — your existing customers are leaving faster, and your biggest customers are paying more to cover it. That diagnostic, not either number on its own, is what this page is about.</p>
        <img src="/images/nrr-vs-grr-retention-diverging-lines-hero.webp" alt="Laptop showing abstract SaaS retention charts with two diverging lines, one rising and one falling" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-8" width={1200} height={800} />

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The two formulas</h2>
          <p className="text-slate-600 leading-relaxed">Both metrics start from the same place: the recurring revenue of a defined cohort of customers at the start of a period (usually a year, sometimes a quarter or a month — always label which). Neither metric counts revenue from customers acquired during the period. New logos are growth, not retention.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Gross revenue retention:</strong></p>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">GRR = (Starting revenue − Churned revenue − Contraction revenue) ÷ Starting revenue × 100</code></div>
          <p className="text-slate-600 mt-4 leading-relaxed">Churned revenue is revenue from customers who cancelled outright. Contraction revenue is revenue lost to downgrades, seat reductions and discounting of existing contracts. Expansion is deliberately excluded — that is the whole point. Because nothing in the formula can add revenue, <strong>GRR is capped at 100%</strong>, and <code className="font-mono text-sm">1 − GRR</code> is your gross revenue churn rate for that cohort and period.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Net revenue retention:</strong></p>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">NRR = (Starting revenue − Churned revenue − Contraction revenue + Expansion revenue) ÷ Starting revenue × 100</code></div>
          <p className="text-slate-600 mt-4 leading-relaxed">Expansion revenue is upsells, cross-sells, seat growth, usage growth and price increases charged to the same cohort. Because expansion can outweigh the losses, <strong>NRR can exceed 100%</strong> — an NRR of 103% means last period&rsquo;s customer base is worth 3% more this period before a single new customer is signed.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">The relationship between the two is exact, and worth memorising:</p>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">NRR − GRR = Expansion revenue ÷ Starting revenue</code></div>
          <p className="text-slate-600 mt-4 leading-relaxed">That gap — the <strong>expansion gap</strong> — is measured in percentage points of starting revenue. It tells you precisely how much work expansion is doing. A 12-point gap on a solid base is a healthy land-and-expand motion. An 18- or 20-point gap on a falling base is a warning, as the diagnostic section below shows.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-6">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold"></th><th className="text-left px-4 py-3 font-bold">GRR</th><th className="text-left px-4 py-3 font-bold">NRR</th></tr></thead>
            <tbody>{comparisonRows.map((row, i) => (<tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-bold text-slate-900">{row.label}</td><td className="px-4 py-3 text-slate-600">{row.grr}</td><td className="px-4 py-3 text-slate-600">{row.nrr}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">One naming note: NRR and net dollar retention are the same calculation. Vendors and board decks use both labels; check the formula, not the name, before comparing two companies&rsquo; figures.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">2026 benchmarks — and why there is no single median</h2>
          <p className="text-slate-600 leading-relaxed">Every figure in this section is an <strong>annual</strong> cohort figure. GRR and NRR are conventionally reported annually; if you track them monthly or quarterly, your numbers will look lower and are not comparable with the table below without restating the period. Never place a monthly figure beside an annual one.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Source (2026)</th><th className="text-left px-4 py-3 font-bold">Cohort</th><th className="text-left px-4 py-3 font-bold">Median GRR</th><th className="text-left px-4 py-3 font-bold">Median NRR</th><th className="text-left px-4 py-3 font-bold">Also reported</th></tr></thead>
            <tbody>{benchmarkRows.map((row, i) => (<tr key={row.source} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 text-slate-600">{row.source}</td><td className="px-4 py-3 text-slate-600">{row.cohort}</td><td className="px-4 py-3 font-semibold text-indigo-700">{row.grr}</td><td className="px-4 py-3 font-semibold text-indigo-700">{row.nrr}</td><td className="px-4 py-3 text-slate-600">{row.also}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">These sources do not agree on one median — GRR spans 84% to 91% — and the disagreement is information, not error:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Cohort composition moves GRR more than NRR.</strong> SaaS Capital&rsquo;s sample is bootstrapped companies in a single ARR band ($3M–$20M). The Aleph/Benchmarkit sample mixes company sizes, includes AI-native companies, and splits by go-to-market motion — its product-led median GRR is 79%, its sales-led median 88%. Contract value matters the same way: in the Aleph/Benchmarkit data, enterprise contracts ($50K–$100K ACV) retain at a median GRR of 91%, while sub-$5K ACV contracts sit at 80%.</li>
            <li><strong>Expansion hides the difference in NRR.</strong> Across those same cuts, NRR barely moves (102–103%) because larger, sales-led cohorts expand more. That is exactly the masking effect this article is about, visible in the benchmark data itself.</li>
            <li><strong>Method matters.</strong> Surveys differ in how they treat downgrades, reactivations and price increases. SaaS Capital&rsquo;s published page, for example, does not state its handling of each of those items — so treat its 91%/103% pair as the figure <em>for that population</em>, not as a universal target.</li>
          </ul>
          <p className="text-slate-600 mt-6 leading-relaxed">Practical reading: if your annual GRR is in the mid-80s to low-90s and your NRR is just above 100%, you are near the median of <em>some</em> credible 2026 cohort — find the cohort that matches your ACV and motion before judging yourself. Segment cuts for larger, sales-led businesses are on our <Link href="/enterprise-b2b-saas" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">enterprise B2B SaaS</Link> page, and the small-company end of the range is covered on our <Link href="/bootstrapped-micro-saas" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">bootstrapped micro-SaaS</Link> page. The full benchmark set lives on our <Link href="/saas-benchmarks" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page.</p>
          <img src="/images/saas-cohort-retention-review-team.webp" alt="SaaS team reviewing abstract cohort retention charts on a wall screen" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">A worked cohort example</h2>
          <p className="text-slate-600 leading-relaxed">Take a company starting a year with <strong>$1,200,000 of ARR</strong> from an existing cohort. During the year:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>Customers who cancel take <strong>$96,000</strong> of ARR with them.</li>
            <li>Customers who downgrade reduce ARR by a further <strong>$48,000</strong>.</li>
            <li>Customers who stay expand by <strong>$204,000</strong> (seats, upsells, usage).</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed">Step by step:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Step 1 — gross retained revenue.</strong> $1,200,000 − $96,000 − $48,000 = <strong>$1,056,000</strong>.</li>
            <li><strong>Step 2 — GRR.</strong> $1,056,000 ÷ $1,200,000 = <strong>88%</strong>. Gross revenue churn is 12% of the starting base.</li>
            <li><strong>Step 3 — net retained revenue.</strong> $1,056,000 + $204,000 = <strong>$1,260,000</strong>.</li>
            <li><strong>Step 4 — NRR.</strong> $1,260,000 ÷ $1,200,000 = <strong>105%</strong>.</li>
            <li><strong>Step 5 — expansion gap.</strong> 105% − 88% = <strong>17 points</strong>, which checks against the inputs: $204,000 ÷ $1,200,000 = 17%. ✓</li>
          </ul>
          <p className="text-slate-600 mt-6 leading-relaxed">Headline view: NRR of 105% looks strong — the base grew 5% with no new logos. The GRR of 88% is the quieter fact: one dollar in eight of the starting base was lost. Neither number is wrong. They become dangerous only when the second one starts moving and nobody watches it — which is the next section.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The diagnostic: when expansion is masking churn</h2>
          <p className="text-slate-600 leading-relaxed">Now run the same company a year later, on the same $1,200,000 starting base for comparability:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>Churn rises to <strong>$132,000</strong> and contraction to <strong>$60,000</strong> — total losses of <strong>$192,000</strong>.</li>
            <li>Expansion rises too, to <strong>$216,000</strong>, driven by the largest accounts buying more.</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed">The maths:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>GRR</strong> = ($1,200,000 − $192,000) ÷ $1,200,000 = $1,008,000 ÷ $1,200,000 = <strong>84%</strong> (down from 88%).</li>
            <li><strong>NRR</strong> = ($1,008,000 + $216,000) ÷ $1,200,000 = $1,224,000 ÷ $1,200,000 = <strong>102%</strong> (down only 3 points from 105%).</li>
            <li><strong>Expansion gap</strong> = 102% − 84% = <strong>18 points</strong> ($216,000 ÷ $1,200,000 = 18% ✓).</li>
          </ul>
          <p className="text-slate-600 mt-6 leading-relaxed">This is the pattern to watch for, stated as a rule:</p>
          <blockquote className="border-l-4 border-indigo-600 bg-indigo-50 rounded-r-2xl px-5 py-4 mt-4 text-slate-700 leading-relaxed"><strong>NRR holding near or above 100% while GRR falls is not stability. It is expansion masking churn.</strong> The base is leaking faster (gross churn rose from 12% to 16% of starting revenue), and a narrowing set of expanding customers is covering the leak.</blockquote>
          <p className="text-slate-600 mt-6 leading-relaxed">Why it cannot last:</p>
          <ol className="list-decimal pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Expansion concentrates.</strong> The customers doing the expanding are usually your largest. As the non-expanding base churns away, NRR becomes dependent on fewer and fewer accounts — one enterprise cancellation can take both numbers down at once.</li>
            <li><strong>Expansion has a ceiling; churn compounds.</strong> A customer can only buy so many seats and modules. A cohort leaking 16% a year halves in about four years (0.84⁴ ≈ 0.50) unless the leak itself is fixed.</li>
            <li><strong>The leaky cohort is tomorrow&rsquo;s smaller expansion pool.</strong> Every churned customer is a customer who will never expand. This year&rsquo;s GRR fall is next year&rsquo;s NRR fall, on a lag.</li>
          </ol>
          <p className="text-slate-600 mt-6 leading-relaxed">A simple decision table for reading the pair together:</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Pattern (annual)</th><th className="text-left px-4 py-3 font-bold">Reading</th><th className="text-left px-4 py-3 font-bold">First move</th></tr></thead>
            <tbody>{decisionRows.map((row, i) => (<tr key={row.pattern} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-bold text-slate-900">{row.pattern}</td><td className="px-4 py-3 text-slate-600">{row.reading}</td><td className="px-4 py-3 text-slate-600">{row.move}</td></tr>))}</tbody></table>
          </div>
          <img src="/images/expansion-masking-churn-leaky-bucket.webp" alt="Illustration of a leaky bucket being filled faster than it leaks, a metaphor for expansion revenue masking churn" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">What to do when the diagnostic fires</h2>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>1. Split GRR by cohort and segment before doing anything else.</strong> An aggregate GRR fall can be one segment collapsing (a pricing tier, an acquisition channel, a cohort onboarded in a bad quarter) while the rest holds. Compute GRR separately by ACV band, by signup cohort and by motion. The Aleph/Benchmarkit spread — 91% GRR at enterprise ACV versus 80% below $5K — shows how wide the internal spread can legitimately be; find <em>your</em> outlier segment.</p>
          <p className="text-slate-600 mt-3 leading-relaxed"><strong>2. Separate churn from contraction.</strong> They have different causes and different owners. Rising churn points at fit, onboarding and product value. Rising contraction points at pricing, packaging and customers shrinking — or at a price increase pushing customers down a tier. The fix, the team and the timeline differ, so never report them as one blended loss number.</p>
          <p className="text-slate-600 mt-3 leading-relaxed"><strong>3. Check who is expanding.</strong> List the accounts behind the expansion figure. If the top five expanding accounts supply most of the expansion gap, your NRR is a concentration risk wearing a healthy costume. Report &ldquo;NRR excluding the top 5 expanders&rdquo; alongside the headline for a quarter and see whether the story survives.</p>
          <p className="text-slate-600 mt-3 leading-relaxed"><strong>4. Fix the leak before buying more expansion.</strong> Expansion programmes — customer-success plays, upsell campaigns, usage pricing — are usually more fun and more fundable than churn work. Resist the order swap. Every point of GRR recovered is a point of NRR you no longer need expansion to replace, and it enlarges the base that can expand later.</p>
          <p className="text-slate-600 mt-3 leading-relaxed"><strong>5. Put both numbers, and the gap, on the same chart every period.</strong> The diagnostic only works as a trend: GRR, NRR and the expansion gap, same cohort definition, same period length, every quarter. A single period&rsquo;s pair is a snapshot; two periods are a story; four are evidence. If you change your cohort definition or period, restate the history — a methodology change that coincides with a GRR fall is indistinguishable from the fall itself.</p>
        </section>

        <section className="mt-10" id="faq">
          <h2 className="text-xl font-black text-slate-950 mb-4">NRR vs GRR: FAQs</h2>
          <div className="space-y-4">{faqs.map((faq) => (<div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs"><h3 className="font-bold text-slate-950 text-sm">{faq.question}</h3><p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p></div>))}</div>
        </section>

        <section className="mt-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 mb-3">Next steps</h2>
          <p className="text-slate-700 text-sm leading-relaxed">Compute both metrics for your last four quarters on one consistent cohort definition, then compare the pair — and the trend in the gap — against the full set on our <Link href="/saas-benchmarks" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page. If your business sells to larger accounts, read the segment cuts on <Link href="/enterprise-b2b-saas" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">enterprise B2B SaaS</Link>; if you are small and self-funded, start with <Link href="/bootstrapped-micro-saas" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">bootstrapped micro-SaaS</Link>. The pair of numbers takes an afternoon to build and gives a SaaS finance stack a simple early-warning check.</p>
          <p className="text-slate-500 text-xs mt-4"><em>This article is general information about SaaS metrics and benchmarking methods. It is not financial, accounting or investment advice, and benchmark figures from third-party surveys describe their samples, not your company.</em></p>
          <p className="text-xs text-slate-500 mt-4">Last updated: November 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
