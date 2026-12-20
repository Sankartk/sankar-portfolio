import Image from "next/image"
import Navbar from "../components/Navbar"

const projects: { n: string; name: string; href: string; github: string; domain: string; spine: string; accent: string; hook: string; story: string; facts: string[][]; preview: (string | number)[][] | null; previewLabel: string | null }[] = [
  {
    n: "01",
    name: "dlq-mcp",
    href: "/projects/dlq-mcp",
    github: "https://github.com/Sankartk/dlq-mcp",
    domain: "AI tools \u00b7 Python + MCP",
    spine: "bg-indigo-500",
    accent: "text-indigo-700",
    hook: "Give an AI the power to re-send production messages. How do you make that safe?",
    story: "Lets an AI assistant look into a queue of failed messages and, only after a person says yes, send some back. It refuses to send without a practice run, caps the speed and size, and treats error text as untrusted because anyone can write instructions into it. 30 test questions score how an AI uses it; a simple keyword matcher fails every safety one. No real AI model has been scored yet, and it is tested against a stand-in, not a live queue.",
    facts: [["tests", "80"], ["eval cases", "30"], ["every replay", "needs a person\u2019s OK"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "02",
    name: "dlq-triage",
    href: "/projects/dlq-triage",
    github: "https://github.com/Sankartk/dlq-triage",
    domain: "Message queues · Go + GraphQL",
    spine: "bg-teal-600",
    accent: "text-teal-700",
    hook: "A queue holds hundreds of failed messages. Are they one problem or twelve?",
    story: "Failed messages pile up in a holding queue and they all look alike. This groups them by cause (in my test run, 24 messages turned out to be 3 problems), then lets a person send one group back: practice run first, slow and stoppable, with a log of who did what. The AI explanation is optional and only sees the error text, never customer data.",
    facts: [["test run", "24 → 3 groups"], ["retry", "practice run first"], ["AI", "optional, off by default"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "03",
    name: "FinFlow",
    href: "/projects/finflow",
    github: "https://github.com/Sankartk/finflow",
    domain: "Financial reconciliation · Python",
    spine: "bg-violet-500",
    accent: "text-violet-700",
    hook: "The bank says a $4,217.50 payment arrived on Aug 29. Your books say Sep 1. Mistake, or just timing?",
    story: "FinFlow compares two lists of payments and tries to explain every mismatch. It tries simple checks first: same amount, dates within 3 days, a reference typed slightly differently, an amount off by under 1%. Only what's left goes to an AI model that runs on my own computer. It also remembers past odd patterns. Runs on generated test transactions, not real bank data.",
    facts: [["checks", "5, in order"], ["AI cost", "$0 (runs locally)"], ["data", "generated test data"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "04",
    name: "regwatch",
    href: "/projects/regwatch",
    github: "https://github.com/Sankartk/regwatch",
    domain: "AI compliance · Python",
    spine: "bg-amber-500",
    accent: "text-amber-700",
    hook: "An AI suggests a trade. Who checks it before any money moves?",
    story: "A checkpoint between a trading idea and the broker. It applies five rules, for example \u201cnever put more than 10% in one stock\u201d and \u201ca trade made by AI needs a human\u2019s OK and a written reason\u201d. Every check is saved so you can answer \u201cwhy did this go through?\u201d months later. It can also read new SEC filings and suggest rules for a person to approve.",
    facts: [["rules", "5"], ["tests", "33"], ["AI-made trades", "need a human OK"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "05",
    name: "alpha-engine",
    href: "/projects/alpha-engine",
    github: "https://github.com/Sankartk/alpha-engine",
    domain: "Trading strategy testing · Python",
    spine: "bg-emerald-500",
    accent: "text-emerald-700",
    hook: "Everyone has a trading strategy that \u201cwould have worked.\u201d This tries to prove it wouldn\u2019t.",
    story: "A tester for trading strategies that blocks the usual ways to cheat by accident: it never uses tomorrow\u2019s prices to make today\u2019s decision, it charges trading costs on every trade, and it tests on time periods the strategy hasn\u2019t seen. Comes with two simple strategies, and can send the same trades to a practice (paper) broker account to compare.",
    facts: [["strategies", "2"], ["tests", "34"], ["measures", "13"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "06",
    name: "market-microstructure",
    href: "/projects/market-microstructure",
    github: "https://github.com/Sankartk/market-microstructure",
    domain: "Order book engine · C++",
    spine: "bg-rose-500",
    accent: "text-rose-700",
    hook: "What happens inside a stock exchange between \u201cbuy\u201d and \u201cfilled\u201d?",
    story: "A program that rebuilds an exchange\u2019s list of buy and sell orders from NASDAQ\u2019s real data format, and flags four kinds of cheating, such as placing a huge fake order and cancelling it half a second later. My first speed test said 45 nanoseconds per order; the honest measurement was 673. Fixing that taught me more than the code did.",
    facts: [["add an order", "673 ns"], ["cancel", "29 ns"], ["cheating checks", "4"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "07",
    name: "CashCast",
    href: "/projects/cashcast",
    github: "https://github.com/Sankartk/cashcast",
    domain: "Cash forecasting · Python",
    spine: "bg-cyan-500",
    accent: "text-cyan-700",
    hook: "A branch manager orders next week\u2019s cash from gut feeling, plus 20% \u201cjust in case.\u201d",
    story: "Predicts how much cash each bank branch will need over the next 14 days from its past withdrawals (paydays, Fridays and so on), and recommends an order amount instead of a flat buffer. It also flags unusual days. Built and tested on generated data for 6 branches, so its accuracy numbers describe the model on that data, not a real bank.",
    facts: [["forecast", "14 days"], ["tests", "14"], ["data", "generated, 6 branches"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "08",
    name: "Ops Copilot",
    href: "/projects/ops-copilot",
    github: "https://github.com/Sankartk/ops-copilot-bedrock",
    domain: "Incident response · Python + AWS",
    spine: "bg-blue-500",
    accent: "text-blue-700",
    hook: "2am. A service is down. The fix is somewhere in a 40-page runbook.",
    story: "Ask a question in plain English and it finds the matching part of your own runbooks, answers using only that text, and names the file it came from. A separate AWS workflow can roll back a bad deployment, but only after a person approves it through an emailed link. A demo with 3 sample runbooks; it uses a local AI model by default, with AWS Bedrock as an option.",
    facts: [["sample runbooks", "3"], ["rollback", "needs a person\u2019s OK"], ["AI", "local by default"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "09",
    name: "FleetPulse",
    href: "/projects/fleetpulse",
    github: "https://github.com/Sankartk/fleetpulse",
    domain: "Fleet maintenance · Java",
    spine: "bg-orange-500",
    accent: "text-orange-700",
    hook: "A truck breaks down. Its service was six weeks overdue. The spreadsheet was the last to know.",
    story: "Keeps track of vehicles, drivers and maintenance jobs. Every hour it looks for overdue jobs and raises one alert per vehicle, not a fresh duplicate every hour. Has a web dashboard and a documented API.",
    facts: [["API endpoints", "26"], ["tests", "16"], ["overdue check", "hourly"]],
    preview: null,
    previewLabel: null,
  },
  {
    n: "10",
    name: "Ledger Reconciler",
    href: "/projects/ledger-reconciler",
    github: "https://github.com/Sankartk/ledger-reconciler",
    domain: "Bank reconciliation \u00b7 Python",
    spine: "bg-sky-500",
    accent: "text-sky-700",
    hook: "What if every mismatch in the daily bank check already knew why it didn\u2019t match?",
    story: "Compares a company\u2019s internal ledger with its bank statement and sorts every mismatch by cause: a timing delay, a duplicate, a missing entry, an amount that differs. It matches in four passes, strict checks first and looser ones after, so what reaches a person is the real problem. A dashboard shows how old each mismatch is. Shown on sample data made by the project\u2019s own script, not real bank data.",
    facts: [["matching passes", "4"], ["storage", "SQLite"], ["data", "generated sample"]],
    preview: null,
    previewLabel: null,
  },
]

export default function Home() {
  return (
    <main className="bg-[#faf9f6] text-stone-900 min-h-screen font-sans">
      <Navbar />

      {/* HERO */}
      <section className="border-b border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 pt-16 pb-14">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>
            <span className="text-xs font-medium text-emerald-700">Open to senior engineering roles</span>
            <span className="text-stone-300">·</span>
            <span className="text-xs text-stone-500">Newark, DE</span>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-8">
            <Image
              src="/profile.jpg"
              width={80}
              height={80}
              priority
              className="w-20 h-20 rounded-2xl object-cover border border-stone-200 flex-shrink-0"
              alt="Sankar"
            />
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] mb-4">
                Sankar Kalyanakumar
              </h1>
              <p className="text-xl text-stone-700 font-medium leading-snug max-w-3xl mb-4">
                I build AI that&apos;s safe to put near real money and real records.
              </p>
              <p className="text-stone-500 text-[15px] leading-relaxed max-w-3xl">
                Getting a model to give a good answer is the easy part. The hard part is everything around it:
                what it was allowed to see, what it was allowed to do, who approved it, and how to stop it when
                it&apos;s wrong. I work in finance, where a wrong number has a cost, so I think about that part a lot.
                Below is how I approach it, and then the projects where I&apos;ve put it into practice.
              </p>
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-3 max-w-3xl border-t border-stone-200 pt-5">
                {[
                  ["Experience", "6 years, financial data systems"],
                  ["Languages", "Go, Java, Python, C++"],
                  ["Platforms", "AWS, Kafka, PostgreSQL"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-400">{k}</dt>
                    <dd className="text-[13px] font-semibold text-stone-800">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-5 mt-6 text-sm">
                <a href="mailto:sankartk11@gmail.com" className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 transition-all">sankartk11@gmail.com</a>
                <a href="https://linkedin.com/in/sankartk11" className="font-medium text-stone-500 hover:text-stone-900 transition-colors" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/Sankartk" className="font-medium text-stone-500 hover:text-stone-900 transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-b border-stone-200 bg-[#f4f3ef]">
        <div className="max-w-screen-xl mx-auto px-6 py-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6">How I think about putting AI to work</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Give it a small job",
                body: "An assistant that can do anything is one you can't vouch for. I give it a short list of tools and the least access that works, so when it gets something wrong, the damage has walls around it.",
              },
              {
                title: "Let it suggest, let a person decide",
                body: "AI can read, sort and draft all day. Before anything that can't be undone, a person sees exactly what is about to happen and says yes, and the record shows who said it.",
              },
              {
                title: "Test it, don't trust the demo",
                body: "A demo that worked once proves very little. I write down the hard questions, score the answers, and keep the ones it gets wrong. If I can't measure it, I don't call it done.",
              },
            ].map(({ title, body }) => (
              <div key={title}>
                <h3 className="font-bold text-stone-900 text-sm mb-2">{title}</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-screen-xl mx-auto px-6 py-14">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400">Selected work</h2>
          <a href="https://github.com/Sankartk" className="text-xs text-stone-400 hover:text-stone-600 transition-colors" target="_blank" rel="noopener noreferrer">all code on GitHub ↗</a>
        </div>

        <div className="grid lg:grid-cols-2 lg:gap-x-16">
          {projects.map((p) => (
            <article key={p.n} className="relative pl-6 py-9 border-b border-stone-200 last:border-0 lg:[&:nth-last-child(-n+2)]:border-0 group">
              {/* spine */}
              <span className={`absolute left-0 top-9 bottom-9 w-[3px] rounded-full ${p.spine} opacity-70 group-hover:opacity-100 transition-opacity`}/>

              <div className="flex items-baseline gap-4 mb-2 flex-wrap">
                <span className="font-mono text-xs text-stone-400">{p.n}</span>
                <h3 className="text-2xl font-bold tracking-tight">
                  <a href={p.href} className="hover:underline decoration-stone-300 underline-offset-4">{p.name}</a>
                </h3>
                <span className="text-xs text-stone-400">{p.domain}</span>
              </div>

              <p className={`text-[15px] font-semibold leading-snug max-w-2xl mb-3 ${p.accent}`}>
                {p.hook}
              </p>
              <p className="text-stone-500 text-sm leading-relaxed max-w-2xl mb-4">
                {p.story}
              </p>

              {/* facts */}
              <div className="flex gap-6 mb-4 flex-wrap">
                {p.facts.map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400">{label}</p>
                    <p className="text-sm font-bold text-stone-800">{value}</p>
                  </div>
                ))}
              </div>

              {/* optional evidence preview */}
              {p.preview && (
                <div className="rounded-lg border border-stone-200 bg-white p-4 max-w-xl mb-4">
                  <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-3">{p.previewLabel}</p>
                  <div className="flex flex-col gap-2">
                    {p.preview.map(([label, count, pct, color]) => (
                      <div key={String(label)} className="flex items-center gap-3">
                        <span className="text-xs text-stone-500 w-28 flex-shrink-0">{label}</span>
                        <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                          <div className="h-1.5 rounded-full" style={{ background: String(color), width: `${Number(pct)}%` }}/>
                        </div>
                        <span className="text-xs font-semibold text-stone-700 w-10 text-right">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-5 text-sm">
                <a href={p.href} className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900 transition-all">Read the write-up</a>
                <a href={p.github} className="text-stone-400 hover:text-stone-700 transition-colors" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OPEN SOURCE */}
      <section className="border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 py-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6">Open-source contribution</h2>
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <a href="https://github.com/beetbox/beets/pull/7279" className="text-[15px] font-semibold text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900" target="_blank" rel="noopener noreferrer">beets #7279: fix a crash when an item&apos;s album was deleted</a>
            <p className="text-stone-500 text-sm leading-relaxed">
              beets is a music library manager. When an album was removed while a song still pointed at it, reading that song crashed.
              My change drops the stale reference and adds two tests, one that fails without the fix. Status: open, waiting for review from the maintainers.
            </p>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="border-t border-stone-200 bg-[#f4f3ef]">
        <div className="max-w-screen-xl mx-auto px-6 py-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-6">What I work with</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { domain: "Data", items: "Kafka, PostgreSQL, Redshift, DynamoDB, Airflow, Glue" },
              { domain: "Backend", items: "Go, Java 21, Spring Boot, FastAPI, GraphQL, Docker" },
              { domain: "Cloud & AI", items: "AWS (SQS, Bedrock, Step Functions, Lambda), Terraform, MCP, Claude API, local AI models with Ollama" },
              { domain: "Trading systems", items: "C++, order books, backtesting" },
            ].map(({ domain, items }) => (
              <div key={domain}>
                <h3 className="font-bold text-stone-900 text-sm mb-1.5">{domain}</h3>
                <p className="text-stone-500 text-[13px] leading-relaxed">{items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-lg mb-4">
            Hiring for this kind of work? I&apos;d like to hear about it.
          </h2>
          <p className="text-stone-500 text-sm max-w-md leading-relaxed mb-6">
            The projects above show how I work. If that&apos;s the kind of engineer you need, my inbox is open.
          </p>
          <a
            href="mailto:sankartk11@gmail.com"
            className="inline-block bg-stone-900 hover:bg-stone-700 text-white font-bold text-sm px-6 py-3 rounded-lg transition-colors"
          >
            sankartk11@gmail.com →
          </a>
        </div>
      </section>

      <footer className="border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-400">
          <span>Sankar Kalyanakumar · Newark, DE</span>
          <div className="flex gap-5">
            <a href="https://linkedin.com/in/sankartk11" className="hover:text-stone-600 transition-colors" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/Sankartk" className="hover:text-stone-600 transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
