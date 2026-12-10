import type { Metadata } from 'next';
import Link from 'next/link';
import HeaderNav from '@/src/components/HeaderNav';
import Footer from '@/src/components/Footer';
import { SUB_NICHES } from '@/src/data/niches';

const pageTitle = 'Burn Multiple: How to Calculate It, What Is Good, and the 3 Ways People Misread It';
const pageDescription =
  'Burn multiple = net burn ÷ net new ARR. Sacks\u2019 bands, why the benchmarks conflict, a worked example, and the 3 misreads that wreck the number.';
const canonical = 'https://bestsaasmetrics.com/burn-multiple';
const heroImage = 'https://bestsaasmetrics.com/images/burn-multiple-capital-efficiency-hero.webp';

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
    images: [{ url: heroImage, width: 1200, height: 800, alt: 'Founder\u2019s desk with a laptop showing an abstract SaaS dashboard \u2014 burn multiple measures how efficiently cash becomes new ARR' }],
  },
  twitter: { card: 'summary_large_image', title: `${pageTitle} | Best SaaS Metrics`, description: pageDescription, images: [heroImage] },
};

const faqs = [
  { question: 'How do you calculate the burn multiple?', answer: 'Burn multiple = net burn \u00f7 net new ARR, both over the same period. Net burn is operating cash out minus cash collected, excluding any financing. Net new ARR is ending ARR minus starting ARR \u2014 equivalently, new + expansion \u2212 contraction \u2212 churned ARR.' },
  { question: 'What is a good burn multiple for a SaaS company?', answer: 'On David Sacks\u2019 original bands: under 1 amazing, 1\u20131.5 great, 1.5\u20132 good, 2\u20133 suspect, over 3 bad. Survey-based bands are more forgiving \u2014 1.5\u20132.5 is the measured median range in SaaS Capital-attributed data, and ICONIQ\u2019s 2025 median for unprofitable software companies under $100M ARR is 1.7. Stage matters more than either table: ~3 can be normal at seed.' },
  { question: 'Can a burn multiple be negative?', answer: 'Yes, two ways, with opposite meanings. Negative burn (you generated cash) with growing ARR gives a negative multiple \u2014 excellent. Positive burn with shrinking ARR also gives a negative multiple \u2014 a warning sign. Always check which input carries the minus sign.' },
  { question: 'What if net new ARR is zero or negative?', answer: 'The metric does not compute. A pre-revenue company has no burn multiple, and a company with flat or shrinking ARR should be diagnosed on churn and burn separately, not through a ratio whose denominator has collapsed.' },
  { question: 'Burn multiple vs Bessemer Efficiency Score \u2014 what\u2019s the difference?', answer: 'They are reciprocals. Bessemer\u2019s Efficiency Score = net new ARR \u00f7 net burn (higher is better). Sacks flipped it in 2020 to create the burn multiple (lower is better), arguing a \u201cburn\u201d framing makes inefficiency harder to ignore. Same inputs, same period rules.' },
];

const sacksRows = [
  { band: 'Under 1', grade: 'Amazing' },
  { band: '1 to 1.5', grade: 'Great' },
  { band: '1.5 to 2', grade: 'Good' },
  { band: '2 to 3', grade: 'Suspect' },
  { band: 'Over 3', grade: 'Bad' },
];

export default function BurnMultiplePage() {
  const defaultNiche = SUB_NICHES[0];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://bestsaasmetrics.com/burn-multiple#faq',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <HeaderNav selectedNiche={defaultNiche} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <nav className="text-xs text-slate-500 mb-3"><Link href="/" className="hover:text-indigo-600">Home</Link> &gt; <span>Burn Multiple</span></nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">Burn Multiple: How to Calculate It, What Is Good, and the 3 Ways People Misread It</h1>
        <p className="text-slate-600 mt-4 leading-relaxed"><strong>The short answer:</strong> the burn multiple is <strong>net burn &divide; net new ARR</strong> over the same period &mdash; how many dollars of cash you burned for each dollar of recurring revenue you added. David Sacks, who created the metric in April 2020, grades <strong>under 1 as &ldquo;amazing&rdquo;, 1&ndash;1.5 &ldquo;great&rdquo;, 1.5&ndash;2 &ldquo;good&rdquo;, 2&ndash;3 &ldquo;suspect&rdquo; and over 3 &ldquo;bad&rdquo;</strong>. But other published bands call 1.5&ndash;2.5 the normal median range &mdash; the benchmarks genuinely conflict, and this guide explains why before it benchmarks you. It also covers the three misreads that produce most wrong burn multiples: counting a funding round as income, mixing measurement windows, and dividing by a near-zero denominator.</p>
        <img src="/images/burn-multiple-capital-efficiency-hero.webp" alt="Founder&rsquo;s desk with a laptop showing an abstract SaaS dashboard &mdash; burn multiple measures how efficiently cash becomes new ARR" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-8" width={1200} height={800} />

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The formula</h2>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">Burn multiple = Net burn &divide; Net new ARR</code></div>
          <p className="text-slate-600 mt-6 leading-relaxed">Both inputs are period figures, and both have a precise meaning:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Net burn</strong> = cash out minus cash collected from operations over the period. It is a <em>cash</em> figure, not your accounting loss, and it <strong>excludes money raised</strong> &mdash; equity and debt financing are not income (that exclusion is misread #1 below).</li>
            <li><strong>Net new ARR</strong> = ending ARR minus starting ARR, built from its parts:</li>
          </ul>
          <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mt-4 overflow-x-auto"><code className="font-mono text-sm">Net new ARR = New ARR + Expansion ARR &minus; Contraction ARR &minus; Churned ARR</code></div>
          <p className="text-slate-600 mt-6 leading-relaxed">The &ldquo;net&rdquo; in the denominator is the metric&rsquo;s whole point. Sacks designed the burn multiple as the inverse of Bessemer Venture Partners&rsquo; Efficiency Score (net new ARR &divide; net burn), flipped so that a higher number reads as worse. Because churn and contraction come out of the denominator, a leaky customer base raises your burn multiple even when the sales team is performing &mdash; the metric grades the whole company, not just go-to-market.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">Two boundary cases before any benchmarks:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>If net burn is negative</strong> (you generated cash) and net new ARR is positive, the multiple is negative &mdash; you are growing while self-funding. That is genuinely excellent, and no band applies.</li>
            <li><strong>If net new ARR is zero or negative, the burn multiple does not compute.</strong> Sacks is explicit that a pre-revenue company has no burn multiple, and a shrinking company has a meaningless one. Misread #3 shows why.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">Worked example, step by step</h2>
          <p className="text-slate-600 leading-relaxed">A B2B SaaS company, one quarter:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Step 1 &mdash; net new ARR.</strong> ARR starts the quarter at <strong>$8.0M</strong> and ends at <strong>$9.2M</strong>. From the parts: new ARR $900K + expansion $550K &minus; contraction $100K &minus; churned $150K = <strong>$1.2M net new ARR</strong>. ($9.2M &minus; $8.0M = $1.2M &mdash; the two routes agree.)</li>
            <li><strong>Step 2 &mdash; net burn.</strong> Cash paid out in the quarter: <strong>$7.8M</strong>. Cash collected from customers: <strong>$6.3M</strong>. Net burn = $7.8M &minus; $6.3M = <strong>$1.5M</strong>. (A financing round closed in the quarter is excluded &mdash; see misread #1.)</li>
            <li><strong>Step 3 &mdash; divide.</strong> Burn multiple = $1.5M &divide; $1.2M = <strong>1.25</strong>.</li>
          </ul>
          <p className="text-slate-600 mt-6 leading-relaxed">Read literally: the company burned <strong>$1.25 for every $1 of net new ARR</strong> it added. On Sacks&rsquo; bands that is &ldquo;great&rdquo;. Hold that verdict &mdash; the next section shows why a different published band set would describe the same 1.25 slightly differently, and why a 2.2 can be &ldquo;suspect&rdquo; in one table and &ldquo;normal&rdquo; in another.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">Run your own quarter through our <Link href="/saas-burn-multiple-calculator" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">burn multiple calculator</Link> &mdash; it refuses the three misreads below instead of quietly computing them.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">What is a good burn multiple? The benchmark conflict, explained</h2>
          <p className="text-slate-600 leading-relaxed">Search this metric and you will find two families of benchmarks that do not agree:</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Family 1 &mdash; Sacks&rsquo; rules of thumb (2020).</strong> The original essay&rsquo;s grading table:</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs mt-4">
            <table className="w-full text-sm"><thead><tr className="bg-slate-900 text-white"><th className="text-left px-4 py-3 font-bold">Burn multiple</th><th className="text-left px-4 py-3 font-bold">Sacks&rsquo; grade</th></tr></thead>
            <tbody>{sacksRows.map((row, i) => (<tr key={row.band} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}><td className="px-4 py-3 font-semibold text-indigo-700">{row.band}</td><td className="px-4 py-3 text-slate-600">{row.grade}</td></tr>))}</tbody></table>
          </div>
          <p className="text-slate-600 mt-6 leading-relaxed">Sacks adds stage markers in the same essay: a seed-stage company &ldquo;might&rdquo; sit around <strong>3</strong> because selling has only just started, dropping to around <strong>2</strong> after the Series A, and improving toward 0 as the company approaches profitability. These are one investor&rsquo;s rules of thumb, written in April 2020 &mdash; not survey results.</p>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Family 2 &mdash; survey distributions.</strong> Bands attributed to SaaS Capital&rsquo;s private-company survey data, as widely republished, describe the <em>measured population</em> instead: under 1 as exceptional (roughly the top 5% of companies), 1&ndash;1.5 as top-quartile, <strong>1.5&ndash;2.5 as the good/median range</strong>, 2.5&ndash;4 as concerning, and over 4 as poor. Bessemer Venture Partners, in its 2024 &ldquo;Rule of X&rdquo; analysis, lands between the two: for an early-stage company with negative free cash flow it looks for a burn multiple of <strong>about 1 to 1.5</strong> as &ldquo;attractive&rdquo;. And ICONIQ&rsquo;s 2025 dataset puts the <strong>median at 1.7</strong> for unprofitable software companies under $100M ARR &mdash; inside Sacks&rsquo; &ldquo;good&rdquo; band, and inside the survey family&rsquo;s median band too.</p>
          <img src="/images/burn-multiple-scale-burn-vs-growth.webp" alt="Balance scale weighing a stack of cash against a growing seedling &mdash; the burn multiple trade-off between cash burned and ARR added" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />
          <p className="text-slate-600 mt-6 leading-relaxed"><strong>Why the bands differ &mdash; three honest reasons:</strong></p>
          <ol className="list-decimal pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Era.</strong> Sacks wrote in April 2020, at the end of a decade in which growth was funded almost without limit; his bands grade against what elite efficiency <em>could</em> look like. The survey bands were measured largely after the 2022 correction, against what companies <em>actually</em> did. An aspirational ruler and a measured distribution will never draw the line in the same place.</li>
            <li><strong>Stage mix.</strong> A seed company at 3 is unremarkable (Sacks himself says so); a Series C company at 3 is in trouble. A single band table that pools all stages &mdash; as most republished tables do &mdash; silently grades a seed company against scale-up standards. The survey family&rsquo;s wider &ldquo;normal&rdquo; range (up to 2.5) partly reflects a pool that includes younger companies.</li>
            <li><strong>Rules of thumb vs data.</strong> Sacks&rsquo; table has no sample behind it and was never claimed to. The survey bands describe a specific pool of private B2B SaaS companies in a specific period. Neither is &ldquo;wrong&rdquo;; they answer different questions &mdash; <em>how efficient could this be?</em> versus <em>how efficient is everyone else right now?</em></li>
          </ol>
          <p className="text-slate-600 mt-6 leading-relaxed"><strong>How to use this honestly:</strong> grade yourself on Sacks&rsquo; bands for the aspiration, locate yourself in the survey distribution for the reality check, and weight your stage more than either table. A 2.2 at seed is ordinary progress; the same 2.2 two rounds later is a conversation. The full benchmark context, including the retention and growth medians these efficiency figures sit alongside, is on our <Link href="/saas-benchmarks" className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">The 3 ways people misread it</h2>
          <p className="text-slate-600 leading-relaxed">Most wrong burn multiples are not arithmetic errors. They are definition errors &mdash; and each one below is shown with the numbers it produces, because each one <em>looks</em> plausible until you see the correct figure beside it.</p>
          <img src="/images/burn-multiple-boardroom-metrics-review.webp" alt="Finance team reviewing SaaS efficiency metrics on a boardroom screen before a board meeting" className="w-full rounded-2xl border border-slate-200 shadow-xs mt-6" width={1200} height={800} loading="lazy" />

          <h3 className="text-lg font-black text-slate-950 mt-8 mb-2">Misread 1: Counting a funding round as income</h3>
          <p className="text-slate-600 leading-relaxed">Net burn is an <em>operating</em> cash figure. The moment a financing inflow is netted against it, the metric stops measuring efficiency and starts measuring fundraising.</p>
          <p className="text-slate-600 mt-4 leading-relaxed">Using the worked example: the company closed a <strong>$5M</strong> round during the quarter. Counted wrongly as cash in, &ldquo;net burn&rdquo; becomes $1.5M &minus; $5M = <strong>&minus;$3.5M</strong>, and the burn multiple becomes &minus;$3.5M &divide; $1.2M = <strong>&minus;2.9</strong> &mdash; an apparently cash-generating growth machine. The true figure is <strong>1.25</strong>. The company did not get more efficient; it got funded. Any burn multiple computed across a raise, a debt draw or a secondary sale must exclude the financing line entirely, or the number is fiction.</p>

          <h3 className="text-lg font-black text-slate-950 mt-8 mb-2">Misread 2: Mismatched measurement windows</h3>
          <p className="text-slate-600 leading-relaxed">Numerator and denominator must cover the <em>same</em> period. Mixing them manufactures any verdict you want from the same company:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>The harsh version:</strong> trailing-twelve-month net burn of <strong>$6.0M</strong> divided by <em>one quarter&rsquo;s</em> net new ARR of <strong>$1.2M</strong> = <strong>5.0</strong> &mdash; deep in Sacks&rsquo; &ldquo;bad&rdquo; band. Matched correctly, TTM net burn $6.0M &divide; TTM net new ARR $4.0M = <strong>1.5</strong>.</li>
            <li><strong>The flattering version:</strong> one quarter&rsquo;s net burn of <strong>$1.5M</strong> divided by the <em>year&rsquo;s</em> net new ARR of <strong>$4.0M</strong> = <strong>0.375</strong> &mdash; apparently &ldquo;amazing&rdquo;, and entirely an artefact.</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed">Same company, same cash, three scores (5.0, 1.5, 0.375) &mdash; two of them are window errors. Pick a window (a quarter is the common board convention; TTM smooths seasonality) and apply it to both sides, every time.</p>

          <h3 className="text-lg font-black text-slate-950 mt-8 mb-2">Misread 3: The near-zero or negative denominator</h3>
          <p className="text-slate-600 leading-relaxed">The denominator is a <em>net</em> figure, so churn can crush it toward zero &mdash; and a ratio with a near-zero denominator explodes without the company changing at all:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li>A churn-heavy quarter: gross additions are healthy, but churn and contraction nearly cancel them, leaving net new ARR of just <strong>$40K</strong> against the same <strong>$1.5M</strong> net burn. Burn multiple = $1.5M &divide; $40K = <strong>37.5</strong>. The company is not &ldquo;37 times worse&rdquo; than the 1.25 example &mdash; the denominator collapsed. The correct reading is a retention emergency, reported as churn, not as a burn multiple.</li>
            <li>A shrinking quarter: net new ARR of <strong>&minus;$200K</strong> with $1.5M of burn gives <strong>&minus;7.5</strong>. A careless reader sees a negative number next to &ldquo;under 1 is amazing&rdquo; and files it as excellent. It is the opposite: the company burned cash <em>and</em> shrank. A negative multiple is only good news when it comes from a negative <em>numerator</em> (cash generated) with a positive denominator (ARR grew).</li>
          </ul>
          <p className="text-slate-600 mt-4 leading-relaxed"><strong>Rule of thumb for all three:</strong> if the burn multiple moves dramatically quarter to quarter while spending barely changed, suspect the inputs &mdash; a raise in the numerator, a window slip, or a denominator wobble &mdash; before you suspect the business.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-black text-slate-950 mb-3">How to improve a burn multiple (once it&rsquo;s measured honestly)</h2>
          <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-600 leading-relaxed">
            <li><strong>Fix the denominator&rsquo;s leak first.</strong> Churn and contraction subtract directly from net new ARR. Recovering $100K of churned ARR improves the multiple exactly as much as adding $100K of new ARR &mdash; usually at a fraction of the cost.</li>
            <li><strong>Watch gross additions vs net.</strong> If new + expansion is strong but the multiple is poor, the problem is retention or contraction, not sales. If gross additions themselves are weak, it is a go-to-market problem. The multiple alone cannot tell you which; its components can.</li>
            <li><strong>Sequence spend behind proof.</strong> The classic pattern behind a deteriorating multiple is hiring a full sales team ahead of a repeatable motion: burn steps up immediately, net new ARR arrives quarters later (or never). Stage the spend so each tranche is justified by the previous one&rsquo;s denominator.</li>
            <li><strong>Track the trend on a fixed window.</strong> A single quarter&rsquo;s multiple is noisy &mdash; one large churn event or one enterprise signing swings it. Boards read the TTM trend; manage to that.</li>
          </ul>
        </section>

        <section className="mt-10" id="faq">
          <h2 className="text-xl font-black text-slate-950 mb-4">Burn Multiple: FAQs</h2>
          <div className="space-y-4">{faqs.map((faq) => (<div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs"><h3 className="font-bold text-slate-950 text-sm">{faq.question}</h3><p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p></div>))}</div>
        </section>

        <section className="mt-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h2 className="text-xl font-black text-slate-950 mb-3">Next steps</h2>
          <p className="text-slate-700 text-sm leading-relaxed">Compute your last quarter both ways &mdash; matched windows, financing excluded &mdash; then run it through the <Link href="/saas-burn-multiple-calculator" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">burn multiple calculator</Link>, which is built to reject the three misreads above. Compare the result against the wider efficiency and retention picture on our <Link href="/saas-benchmarks" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline">SaaS benchmarks</Link> page before your next board conversation.</p>
          <p className="text-slate-500 text-xs mt-4"><em>This article is general information about SaaS metrics and benchmarking methods. It is not financial, accounting or investment advice, and benchmark figures from third-party surveys describe their samples, not your company.</em></p>
          <p className="text-xs text-slate-500 mt-4">Last updated: November 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
