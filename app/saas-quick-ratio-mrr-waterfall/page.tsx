import type { Metadata } from 'next';
import Link from 'next/link';
import HeaderNav from '@/src/components/HeaderNav';
import Footer from '@/src/components/Footer';
import { SUB_NICHES } from '@/src/data/niches';

const pageTitle = 'SaaS Quick Ratio and the Net-New-MRR Waterfall: How to Build Them';
const pageDescription =
  'SaaS quick ratio = (new + expansion MRR) ÷ (contraction + churned MRR). Build it and the net-new-MRR waterfall correctly, with a reconciled worked month.';
const canonical = 'https://bestsaasmetrics.com/saas-quick-ratio-mrr-waterfall';
const heroImage = 'https://bestsaasmetrics.com/images/saas-quick-ratio-mrr-flows-hero.webp';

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
    images: [{ url: heroImage, width: 1200, height: 800, alt: 'Two streams of abstract glowing shapes flowing into and out of a central reservoir, representing MRR gained versus MRR lost in the SaaS quick ratio' }],
  },
  twitter: { card: 'summary_large_image', title: `${pageTitle} | Best SaaS Metrics`, description: pageDescription, images: [heroImage] },
};

const faqs = [
  { question: 'What is the SaaS quick ratio formula?', answer: '(New MRR + expansion MRR) ÷ (contraction MRR + churned MRR), all four measured over the same period. It reads as dollars of recurring revenue gained per dollar lost.' },
  { question: 'What is a good SaaS quick ratio?', answer: 'The widely quoted reference point is 4, from Mamoon Hamid at Social Capital, who treated 4 or above as the mark of a company worth backing and below 2 as a sign churn is probably too high. That is one investor’s framework for growth-stage companies, not a measured industry median — interpret your ratio by stage, by trend, and always next to net new MRR in dollars.' },
  { question: 'What is net new MRR?', answer: 'New MRR + expansion MRR − contraction MRR − churned MRR for the period. Opening MRR + net new MRR must equal closing MRR exactly; if it does not, the movements are misclassified.' },
  { question: 'How do I draw an MRR waterfall correctly?', answer: 'Full-height opening bar; each movement as a floating step beginning where the previous step ended (gains step up, losses step down); full-height closing bar equal to opening + net new. Every dollar of change in exactly one movement, every figure labelled in monthly currency.' },
];

const benchmarkRows = [
  { band: 'Below 1.0', reading: 'Losses exceed gains — the MRR base is shrinking' },
  { band: '1.0–2.0', reading: 'Gains cover losses, but churn is likely too high (Social Capital’s warning zone)' },
  { band: '2.0–4.0', reading: 'Gains comfortably exceed losses' },
  { band: '4.0 and above', reading: 'The level Social Capital said it preferred for enterprise SaaS investments' },
];

const workedRows = [
  { step: 'Opening MRR', movement: '—', running: '$200,000' },
  { step: '+ New MRR', movement: '+$24,000', running: '$224,000' },
  { step: '+ Expansion MRR', movement: '+$12,000', running: '$236,000' },
  { step: '− Contraction MRR', movement: '−$5,000', running: '$231,000' },
  { step: '− Churned MRR', movement: '−$7,000', running: '$224,000' },
  { step: 'Closing MRR', movement: '', running: '$224,000' },
];

const templateRows = [
  { month: 'Jan (opening MRR $200,000)', newMrr: '$24,000', expansion: '$12,000', contraction: '$5,000', churned: '$7,000', netNew: '$24,000', closing: '$224,000' },
  { month: 'Feb', newMrr: '$20,000', expansion: '$14,000', contraction: '$6,000', churned: '$8,000', netNew: '$20,000', closing: '$244,000' },
  { month: 'Mar', newMrr: '$28,000', expansion: '$10,000', contraction: '$4,000', churned: '$6,000', netNew: '$28,000', closing: '$272,000' },
];

export default function SaasQuickRatioMrrWaterfallPage() {
  const defaultNiche = SUB_NICHES[0];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://bestsaasmetrics.com/saas-quick-ratio-mrr-waterfall#faq',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <HeaderNav selectedNiche={defaultNiche} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <nav className="text-xs text-slate-500 mb-3"><Link href="/" className="hover:text-indigo-600">Home</Link> &gt; <span>SaaS Quick Ratio and the Net-New-MRR Waterfall</span></nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">SaaS Quick Ratio and the Net-New-MRR Waterfall: How to Build Them</h1>
        <p className="text-slate-600 mt-4 leading-relaxed"><strong>Quick answer:</strong> the SaaS quick ratio is <strong>(new MRR + expansion MRR) &divide; (contraction MRR + churned MRR)</strong> — how many dollars of recurring revenue you gain for every $1 you lose in the same period. The famous benchmark of <strong>4</strong> comes from Mamoon Hamid at Social Capital, who treated 4 or above as the mark of a company worth backing; it is one investor&rsquo;s stated preference from the mid-2010s, not a measured industry median, and this guide treats it that way. Both the ratio and the net-new-MRR waterfall are built from the same four movements — new, expansion, contraction, churned — and below you get the correct waterfall construction, a worked month that reconciles to the dollar, and a template you can copy.</p>
        <img src="/images/saas-quick-ratio-mrr-flows-hero.webp" alt="Two streams of abstract glowing shapes flowing into and out of a central reservoir, representing MRR gained versus MRR lost in the SaaS quick ratio" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-8" width={1200} height={800} />

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The quick ratio formula</h2>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">SaaS Quick Ratio = (New MRR + Expansion MRR) &divide; (Contraction MRR + Churned MRR)</code></div>
          <p className="text-slate-600 mt-6 leading-relaxed">The four components, defined once and used consistently:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>New MRR</strong> — recurring revenue from customers who were not paying at the start of the period.</li>
            <li><strong>Expansion MRR</strong> — extra recurring revenue from customers who were already paying: upgrades, added seats, add-ons. (Decide once whether reactivations of previously churned customers count here or as their own line, and never change the rule mid-trend — sources differ on this, and it moves the ratio.)</li>
            <li><strong>Contraction MRR</strong> — recurring revenue lost from customers who stayed but pay less: downgrades, removed seats, removed add-ons.</li>
            <li><strong>Churned MRR</strong> — recurring revenue lost from customers who left entirely.</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed">Read the result as dollars gained per dollar lost. A quick ratio of 3.0 means the business added $3 of MRR for every $1 it lost in that period. A ratio of exactly 1.0 means gains precisely replaced losses — net new MRR of zero, however busy the sales team looked. Below 1.0, the recurring base shrank.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">Two properties to keep in mind before benchmarking anything:</p>
          <ol className="list-decimal pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>The quick ratio hides scale.</strong> A company that gains $6,000 and loses $1,000 has a quick ratio of 6; a company that gains $600,000 and loses $200,000 has a ratio of 3. The first number is &ldquo;better&rdquo; and the second business added one hundred times more net revenue. Always report the ratio next to net new MRR in dollars.</li>
            <li><strong>The quick ratio is not the accounting quick ratio.</strong> The finance &ldquo;quick ratio&rdquo; (acid test) measures liquidity — liquid assets against current liabilities. The SaaS metric borrows the name and nothing else. Confusing the two in a board pack is a real and avoidable embarrassment.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The benchmark of 4 — what it actually is</h2>
          <p className="text-slate-600 leading-relaxed">The number 4 attached to this metric traces to <strong>Mamoon Hamid, then a partner at Social Capital</strong>, who coined the SaaS quick ratio and proposed that a ratio of 4 or above marked a company worth investing in. Chargebee&rsquo;s glossary records the framing directly: Hamid &ldquo;came up with the hypothesis that a quick ratio of 4 and above was a company worth investing in,&rdquo; and because Social Capital backed companies such as Slack, Box and Yammer, the threshold travelled widely. Secondary summaries of Social Capital&rsquo;s diligence writing add the other reference point: below 2, &ldquo;your churn is probably too high.&rdquo; Wall Street Prep&rsquo;s summary, as relayed by Auryn VC&rsquo;s glossary, bands the metric as below 1.0 poor, 1.0–4.0 average, above 4.0 strong.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">Read honestly, that gives you a defensible interpretation table — labelled as one firm&rsquo;s framework, not as population data:</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Quick ratio</th><th className="text-left px-4 py-3 font-bold">Reading (Social Capital framing)</th></tr></thead>
            <tbody>{benchmarkRows.map((row, i) => (<tr key={row.band} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.band}</td><td className="px-4 py-3 text-slate-600">{row.reading}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">What this benchmark is <strong>not</strong>: a median, a percentile, or a promise. It was set for growth-stage, venture-backed enterprise SaaS in a period when new logos were cheaper to win than they are now, and it takes no account of stage — a mature company with a huge base will structurally post a lower ratio than a small company doubling off a tiny denominator, because its churned MRR is large in absolute terms even at a low churn <em>rate</em>. Some recent commentary argues the achievable range has compressed since the benchmark was published; those claims rest on aggregated vendor data we could not verify against a primary source, so this article does not quote replacement percentiles. Use 4 as an aspirational reference point for early growth-stage companies, use the below-2 warning as a prompt to inspect churn, and judge your own company primarily on its trend and on the dollar amounts underneath. The retention benchmarks that sit behind the denominator — churn, GRR and NRR medians — are collected on our <Link href="/saas-benchmarks" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Net new MRR: the build underneath the ratio</h2>
          <p className="text-slate-600 leading-relaxed">The quick ratio is a summary. The waterfall is the evidence. Net new MRR is defined as:</p>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR<br />Closing MRR = Opening MRR + Net New MRR</code></div>
          <p className="text-slate-600 mt-6 leading-relaxed">That second line is the discipline: <strong>opening MRR + net new MRR must equal closing MRR exactly.</strong> If it does not, a movement has been double-counted, missed, or classified inconsistently — and every metric built on the movements, the quick ratio included, is wrong by the same amount. A waterfall that does not reconcile is not a chart with a rounding issue; it is a reporting error.</p>

          <h3 className="font-bold text-slate-950 mt-8 mb-2">Build the waterfall correctly</h3>
          <p className="text-slate-600 leading-relaxed">Published MRR waterfalls — including, as ranking commentary in this niche has noted, some from well-known analytics brands — frequently get the construction wrong in the same few ways. The correct construction is:</p>
          <ol className="list-decimal pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Start from opening MRR as a full-height bar.</strong> The first bar is the whole base, not a movement.</li>
            <li><strong>Each movement is a floating step that starts where the previous step ended.</strong> New MRR steps <em>up from</em> opening MRR; expansion steps up from there; contraction steps <em>down from</em> the running total; churned steps down from the running total again. A movement bar that starts from zero is not a waterfall step — it is a separate bar chart wearing a waterfall&rsquo;s clothes, and it makes the gains and losses impossible to compare against the base they act on.</li>
            <li><strong>End with closing MRR as a full-height bar</strong>, at exactly opening + net new. The reader should be able to check the arithmetic from the picture alone.</li>
            <li><strong>Keep the four movements mutually exclusive.</strong> Every dollar of change belongs to exactly one movement. The classic double-count: a customer who upgrades in the first week of a month and churns in the last week gets booked as both expansion <em>and</em> churn at full value. Pick a rule — a common one is to classify by the customer&rsquo;s net movement across the whole period — and apply it to everyone. The identity in the formula above only holds when the components are disjoint.</li>
            <li><strong>Label every figure in currency, monthly.</strong> These are monthly MRR movements. Do not place an annualised figure (an ARR movement) on the same waterfall as monthly movements; if you report the ARR waterfall, build it separately and label it annual.</li>
          </ol>
          <img src="/images/net-new-mrr-waterfall-steps-concept.webp" alt="Abstract stepped blocks rising and falling like a staircase, representing the steps of a net-new-MRR waterfall from opening to closing MRR" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />

          <h3 className="font-bold text-slate-950 mt-8 mb-2">Worked month: a waterfall that reconciles</h3>
          <p className="text-slate-600 leading-relaxed">An illustrative SaaS company, one month, all figures monthly MRR:</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Step</th><th className="text-left px-4 py-3 font-bold">Movement</th><th className="text-left px-4 py-3 font-bold">Running MRR</th></tr></thead>
            <tbody>{workedRows.map((row, i) => (<tr key={row.step} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.step}</td><td className="px-4 py-3 text-slate-600">{row.movement}</td><td className="px-4 py-3 text-slate-600">{row.running}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed"><strong>Step-by-step verification:</strong></p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>Net new MRR = $24,000 + $12,000 − $5,000 − $7,000 = <strong>$24,000</strong></li>
            <li>Closing check: $200,000 + $24,000 = <strong>$224,000</strong> ✓ — matches the running total after the last step. The waterfall reconciles exactly.</li>
            <li>Quick ratio for the same month = ($24,000 + $12,000) &divide; ($5,000 + $7,000) = $36,000 &divide; $12,000 = <strong>3.0</strong> — $3 gained per $1 lost, inside the 2.0–4.0 band of the Social Capital framing, below its preferred 4.</li>
            <li>Growth rate for context: $24,000 &divide; $200,000 = <strong>12.0% net MRR growth for the month</strong> — the ratio and the growth rate describe the same month from different angles, and reporting both stops a high ratio on a tiny base (or a modest ratio on a huge one) from misleading anyone.</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed">Note what the waterfall shows that the single ratio hides: contraction ($5,000) is nearly as large as churn ($7,000). Customers who stay but shrink are this company&rsquo;s second-biggest leak — a different problem, with a different owner, than customers who leave. That is the entire reason to build the waterfall instead of quoting the ratio alone. If your churn inputs need checking first, run them through our <Link href="/saas-churn-rate-calculator" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS churn rate calculator</Link> before building the month&rsquo;s bridge.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The copyable template</h2>
          <p className="text-slate-600 leading-relaxed">Keep one row per month, in currency, with the closing MRR of each month becoming the opening MRR of the next. The three example rows below chain together — each month&rsquo;s closing figure is the next month&rsquo;s starting base, and every row reconciles on its own.</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Month</th><th className="text-left px-4 py-3 font-bold">New MRR</th><th className="text-left px-4 py-3 font-bold">Expansion MRR</th><th className="text-left px-4 py-3 font-bold">Contraction MRR</th><th className="text-left px-4 py-3 font-bold">Churned MRR</th><th className="text-left px-4 py-3 font-bold">Net New MRR</th><th className="text-left px-4 py-3 font-bold">Closing MRR</th></tr></thead>
            <tbody>{templateRows.map((row, i) => (<tr key={row.month} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.month}</td><td className="px-4 py-3 text-slate-600">{row.newMrr}</td><td className="px-4 py-3 text-slate-600">{row.expansion}</td><td className="px-4 py-3 text-slate-600">{row.contraction}</td><td className="px-4 py-3 text-slate-600">{row.churned}</td><td className="px-4 py-3 text-slate-600">{row.netNew}</td><td className="px-4 py-3 text-slate-600">{row.closing}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">Checks a template should run on itself every month:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Row check:</strong> new + expansion − contraction − churned = net new, for every row. (Feb: $20,000 + $14,000 − $6,000 − $8,000 = $20,000 ✓. Mar: $28,000 + $10,000 − $4,000 − $6,000 = $28,000 ✓.)</li>
            <li><strong>Chain check:</strong> last month&rsquo;s closing MRR + this month&rsquo;s net new = this month&rsquo;s closing MRR. (Feb: $224,000 + $20,000 = $244,000 ✓. Mar: $244,000 + $28,000 = $272,000 ✓.)</li>
            <li><strong>Quick ratio per row:</strong> Jan 3.0 (above), Feb ($20,000 + $14,000) &divide; ($6,000 + $8,000) = $34,000 &divide; $14,000 ≈ <strong>2.43</strong>, Mar ($28,000 + $10,000) &divide; ($4,000 + $6,000) = $38,000 &divide; $10,000 = <strong>3.8</strong>. Three months of ratios — 3.0, 2.43, 3.8 — tell a more honest story than any one of them alone: February&rsquo;s dip came from the denominator (churn and contraction both rose), not from weaker sales.</li>
            <li><strong>Definition check:</strong> the same classification rules (reactivations, mid-month upgrades-then-churns, annual plans normalised to monthly) applied to every row. A template whose definitions drift is worse than no template, because its trend line looks meaningful and is not.</li>
          </ul>
          <img src="/images/monthly-mrr-reporting-template-desk.webp" alt="Finance operator reviewing a blank structured reporting grid on a monitor, representing the monthly net-new-MRR template" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Common mistakes</h2>
          <p className="text-slate-600 leading-relaxed"><strong>Quoting the ratio without the dollars.</strong> Covered above, and worth repeating as the commonest reporting sin: ratio 6 on $6,000 of gains is a rounding error with good PR. Dollars first, ratio second.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Mixing periods.</strong> A quick ratio built from a quarter&rsquo;s new MRR over a month&rsquo;s churned MRR is meaningless. All four components must cover the identical period — and say which period, every time.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Counting reactivations twice, or wherever they flatter.</strong> A returning customer booked as new MRR <em>and</em> left inside expansion, or moved between categories month to month, breaks the mutual-exclusivity rule and the reconciliation with it. Choose a home for reactivations — many teams count them as new, some as expansion — and keep it there.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Building the waterfall from zero-based bars.</strong> If each movement bar starts at zero, the chart cannot be checked against opening and closing MRR, and errors hide in it comfortably. Floating steps, running totals, full-height opening and closing bars.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Treating 4 as a pass/fail line for every stage.</strong> The Social Capital framing was an investor&rsquo;s screen for growth-stage enterprise SaaS. A ratio of 2.5 at a large, mature base can describe a healthier business than a ratio of 5 at a tiny one. Compare against your own trend and the benchmarks on our <Link href="/saas-benchmarks" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page, not against a single 2010s threshold.</p>
        </section>

        <section className="mt-10" id="faq">
          <h2 className="text-xl font-black text-slate-950 mb-4">FAQ</h2>
          <div className="space-y-4">{faqs.map((faq) => (<div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs"><h3 className="font-bold text-slate-950 text-sm">{faq.question}</h3><p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p></div>))}</div>
        </section>

        <section className="mt-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 mb-3">Next steps</h2>
          <p className="text-slate-700 text-sm leading-relaxed">Build last month&rsquo;s waterfall from your billing export, check that it reconciles to the dollar, and only then compute the quick ratio. Verify the churn side of the denominator with the <Link href="/saas-churn-rate-calculator" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS churn rate calculator</Link>, and set the result in context with the retention and growth medians on our <Link href="/saas-benchmarks" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page.</p>
          <p className="text-slate-500 text-xs mt-4"><em>This article is general information about SaaS metrics and benchmarking methods. It is not financial, accounting or investment advice, and benchmark figures from third-party surveys describe their samples, not your company.</em></p>
          <p className="text-xs text-slate-500 mt-4">Last updated: November 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
