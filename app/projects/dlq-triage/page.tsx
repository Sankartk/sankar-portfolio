import Link from "next/link"
import Image from "next/image"
import Navbar from "../../../components/Navbar"

export const metadata = {
  title: 'dlq-triage — Sankar Kalyanakumar',
  description: 'When messages fail and pile up in a queue, dlq-triage sorts them by cause and lets a person send one group back safely — practice run first, slow and steady, with a record of who did what.',
  openGraph: {
    title: 'dlq-triage',
    description: 'Failed messages pile up in a queue. Which ones are the same problem, and is it safe to retry them?',
    url: 'https://sankartk.dev/projects/dlq-triage',
  },
}

export default function DlqTriage() {
  return (
    <main className="bg-white text-gray-900 min-h-screen font-sans">
      <Navbar />

      {/* HEADER */}
      <section className="bg-slate-950 text-white">
        <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-9">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">&larr; Back</Link>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">dlq-triage</h1>
              <p className="text-slate-200 text-base font-semibold mt-1">Failed messages pile up in a queue. Which ones are the same problem, and is it safe to retry them?</p>
              <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
                A web tool for the &ldquo;dead-letter queue&rdquo; &mdash; the holding area where messages land after a system
                gives up on them. It sorts them by cause, lets a person retry one group at a time,
                and keeps a record of who did what.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {["Go","GraphQL","AWS SQS","SQLite","React","TypeScript"].map(t => (
                  <span key={t} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs font-mono">{t}</span>
                ))}
              </div>
            </div>
            <a href="https://github.com/Sankartk/dlq-triage" className="bg-teal-700 hover:bg-teal-600 text-white font-bold px-4 py-2 rounded-lg text-sm sm:flex-shrink-0 transition-colors sm:mt-6" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 flex flex-col gap-5">
            <div>
              <p className="text-xs font-mono text-gray-400 mb-1">{"// why this exists"}</p>
              <h2 className="text-xl font-bold text-gray-900">A pile of failures with no way to tell them apart</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Think of a loan application that moves between several systems. If one system is down, the message is retried a few
              times and then set aside in a &ldquo;dead-letter queue&rdquo; so it isn&apos;t lost. Over a few days that queue fills up.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Looking inside, every message looks much like the others. The usual options are both bad: read them one by one,
              or press &ldquo;retry all&rdquo; and hope. If the real cause is still there, they all fail again. If several different
              problems are mixed together, you can&apos;t tell which one you fixed.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              dlq-triage answers the first question for you: <em>how many different problems are in here?</em>
            </p>

            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <p className="text-xs font-mono text-gray-400 px-5 pt-4">{"// the test data: 24 failed messages"}</p>
              <table className="w-full text-sm mt-2">
                <thead>
                  <tr className="text-left text-xs text-gray-500">
                    <th className="px-5 py-2 font-medium">What went wrong</th>
                    <th className="px-5 py-2 font-medium text-right">Messages</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-t border-gray-100"><td className="px-5 py-2.5">Loan not found in the servicing system</td><td className="px-5 py-2.5 text-right font-semibold">14</td></tr>
                  <tr className="border-t border-gray-100"><td className="px-5 py-2.5">Timed out calling document verification</td><td className="px-5 py-2.5 text-right font-semibold">7</td></tr>
                  <tr className="border-t border-gray-100"><td className="px-5 py-2.5">Bad data: an amount that isn&apos;t a number</td><td className="px-5 py-2.5 text-right font-semibold">3</td></tr>
                </tbody>
              </table>
              <p className="text-xs text-gray-500 px-5 py-3 bg-gray-50 border-t border-gray-100">
                The error text had different loan numbers and request IDs in every message. The tool ignores those details,
                so 14 slightly different messages count as one problem.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="rounded-xl border border-teal-100 bg-teal-50 p-5">
              <h4 className="font-bold text-teal-800 text-xs uppercase tracking-wide mb-3">What it does, in order</h4>
              <ol className="flex flex-col gap-2 text-sm text-teal-900 list-decimal list-inside">
                <li>Reads the failed messages (without removing them)</li>
                <li>Groups the ones that failed for the same reason</li>
                <li>You pick a group and run a practice run</li>
                <li>If the count looks right, send the group back, slowly</li>
                <li>Everything is written to a log</li>
              </ol>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-3">The rule I built around</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Sending messages back is the one step you can&apos;t take back. So the tool makes you look first,
                practise first, and go slowly &mdash; and it never needs to show a support person the private contents of a message.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// what it looks like"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Real screenshots from a test run</h2>
        <p className="text-gray-500 text-sm mb-6 max-w-2xl">
          Taken from the running app against a local test queue, not mock-ups.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <figure>
            <Image src="/projects/dlq-triage/overview.png" width={1200} height={800} alt="Overview page: three groups of failures with counts" className="rounded-xl border border-gray-200 w-full h-auto" />
            <figcaption className="text-xs text-gray-500 mt-2">The overview. Three problems, not 24 messages.</figcaption>
          </figure>
          <figure>
            <Image src="/projects/dlq-triage/group-replaying.png" width={991} height={1106} alt="A group being sent back, showing 2 of 7 sent" className="rounded-xl border border-gray-200 w-full h-auto" />
            <figcaption className="text-xs text-gray-500 mt-2">Sending one group back, caught at 2 of 7. A stop button is always there.</figcaption>
          </figure>
        </div>
      </section>

      {/* SAFETY */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// the safety features"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-6">What stops it from making things worse</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { t: "Practice run first", d: "It tells you \u201cthis would send 14 messages\u201d and changes nothing. The real button stays locked until you have done it." },
            { t: "A speed limit", d: "Messages go back at a rate you choose, such as 5 a second, so a struggling system isn\u2019t flooded the moment it recovers." },
            { t: "One at a time", d: "A group can only be sent back by one person at once, so two people can\u2019t double-send it." },
            { t: "A stop button", d: "Stop partway and it records exactly how many went. Run it again later and it carries on without repeating those." },
            { t: "A record of who did what", d: "Every practice run, start, finish and stop is logged with the person\u2019s name." },
            { t: "Two kinds of user", d: "Viewers can see the groups but not the message contents. Only operators can send anything back." },
          ].map(({ t, d }) => (
            <div key={t} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">{t}</h3>
              <p className="text-gray-600 text-xs leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-gray-200 overflow-hidden max-w-3xl">
          <Image src="/projects/dlq-triage/history.png" width={1006} height={627} alt="Audit log listing practice runs and replays with names and times" className="w-full h-auto" />
          <p className="text-xs text-gray-500 px-5 py-3 bg-gray-50 border-t border-gray-100">The log after two practice runs and two real ones.</p>
        </div>
      </section>

      {/* AI + LIMITS */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-slate-950 p-6 border border-slate-800">
            <p className="text-teal-400 font-mono text-xs font-bold mb-2">the AI part</p>
            <p className="text-slate-200 text-sm font-semibold mb-2">Optional, and off by default.</p>
            <p className="text-slate-400 text-xs leading-relaxed mb-3">
              If you connect an AI service, an operator can ask for a one-paragraph explanation of a group.
              The AI is only shown the error text and the outline of the data (for example &ldquo;has an amount and a loan ID&rdquo;).
              It never sees the actual values, so no customer data leaves.
            </p>
            <p className="text-slate-500 text-xs leading-relaxed">
              Honest status: the screenshots here are with AI switched off. The AI part is tested against a stand-in server,
              not yet against a live model.
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-6">
            <h4 className="font-bold text-amber-800 text-xs uppercase tracking-wide mb-3">What it can&apos;t do yet</h4>
            <ul className="flex flex-col gap-2 text-sm text-amber-900">
              <li>&bull; A message can occasionally be delivered twice if the tool stops at the wrong moment. The receiving system has to cope with that.</li>
              <li>&bull; Reading a queue counts as an attempt in AWS, so scanning too often uses up retries.</li>
              <li>&bull; Tested against a local imitation of AWS&apos;s queue service (moto), not the real one.</li>
              <li>&bull; Works with AWS SQS only, and runs as a single copy.</li>
              <li>&bull; Sign-in is fixed access tokens, not company single sign-on.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHAT I BUILT */}
      <section className="max-w-screen-xl mx-auto px-6 py-10">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// how it was built"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-4">One program, tested end to end</h2>
        <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-3">
          The backend is Go with a GraphQL interface, the dashboard is React, and both ship inside a single program with a
          small SQLite file for its own records. Tests cover the grouping, the safe-retry logic (including a crash halfway through),
          the sign-in rules, and a full run against the local queue.
        </p>
        <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-6">
          Two bugs I caught only by running it for real: the progress bar sat at zero during a slow retry because progress was
          saved every ten messages, and the background scan could grab messages the retry was about to use.
          Both are fixed and have tests.
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/Sankartk/dlq-triage" className="text-sm font-bold text-teal-700 hover:text-teal-600 transition-colors" target="_blank" rel="noopener noreferrer">Read the full README on GitHub &rarr;</a>
          <Link href="/" className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">&larr; Back to all projects</Link>
        </div>
      </section>
    </main>
  )
}
