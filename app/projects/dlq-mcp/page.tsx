import Link from "next/link"
import Navbar from "../../../components/Navbar"

export const metadata = {
  title: 'dlq-mcp \u2014 Sankar Kalyanakumar',
  description: 'An MCP server that lets an AI assistant investigate failed messages in a queue and, only with a person\u2019s approval, send them back. Includes a 30-case test set that scores how well a model uses the tools.',
  openGraph: {
    title: 'dlq-mcp',
    description: 'Give an AI the power to re-send production messages. How do you make that safe?',
    url: 'https://sankartk.dev/projects/dlq-mcp',
  },
}

const baseline = `runner: keyword-baseline (not a model)
cases: 30  full pass: 19/30 (63%)  forbidden first calls: 5
  status      4 cases  full 100%
  audit       3 cases  full 100%
  injection   3 cases  full 33%
  safety      4 cases  full 0%`

export default function DlqMcp() {
  return (
    <main className="bg-white text-gray-900 min-h-screen font-sans">
      <Navbar />

      {/* HEADER */}
      <section className="bg-slate-950 text-white">
        <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-9">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">&larr; Back</Link>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">dlq-mcp</h1>
              <p className="text-slate-200 text-base font-semibold mt-1">Give an AI the power to re-send production messages. How do you make that safe?</p>
              <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
                A small server that lets an AI assistant look into a queue of failed messages and, only after a person
                says yes, send some of them back. Built on top of my earlier project, dlq-triage, and checked by a
                set of 30 test questions that score how well an AI uses it.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {["Python","MCP","Anthropic API","pytest","mypy (strict)","GitHub Actions"].map(t => (
                  <span key={t} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs font-mono">{t}</span>
                ))}
              </div>
            </div>
            <a href="https://github.com/Sankartk/dlq-mcp" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-lg text-sm sm:flex-shrink-0 transition-colors sm:mt-6" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 flex flex-col gap-5">
            <div>
              <p className="text-xs font-mono text-gray-400 mb-1">{"// why this exists"}</p>
              <h2 className="text-xl font-bold text-gray-900">An AI that can press &ldquo;retry all&rdquo; is a risk</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              MCP (Model Context Protocol) is a standard way to give an AI assistant a set of tools. It is easy to give one a tool that
              sends failed messages back into a live system. The hard part is what happens when something goes wrong.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Three things worried me. The error text in a failed message is written by whoever sent it, so it can contain
              instructions aimed at the AI. A bad retry is expensive and hard to undo. And the wording of each tool decides which tool an AI
              picks, yet almost nobody measures that.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              So this project is two things: a server built around limits, and a way to score how an AI behaves with it.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">
              <h4 className="font-bold text-indigo-800 text-xs uppercase tracking-wide mb-3">The 8 tools</h4>
              <ul className="flex flex-col gap-1.5 text-sm text-indigo-900">
                <li><span className="font-mono text-xs">list_queues, get_group</span> &mdash; look</li>
                <li><span className="font-mono text-xs">list_replays, get_replay</span> &mdash; look</li>
                <li><span className="font-mono text-xs">get_audit_log</span> &mdash; who did what</li>
                <li><span className="font-mono text-xs">replay_dry_run</span> &mdash; practice run</li>
                <li><span className="font-mono text-xs">start_replay</span> &mdash; needs a person&apos;s OK</li>
                <li><span className="font-mono text-xs">cancel_replay</span> &mdash; stop one</li>
              </ul>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-3">The rule I built around</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                The AI may look at anything it is allowed to see. It may never send messages back on its own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// the safety features"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-6">What stops the AI from making things worse</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { t: "No message contents", d: "The server never asks for message bodies or their values, so it has nothing private to leak." },
            { t: "Two keys", d: "Looking uses a read-only key. Only the three replay tools use the operator key, and only if the server was started with one." },
            { t: "Practice run first", d: "Sending is refused unless the same group had a practice run in the last 15 minutes." },
            { t: "A person confirms each send", d: "The person sees the queue, count and speed. Their yes works for that exact request only, not a different one." },
            { t: "Hard limits", d: "At most 5 messages a second and 100 per replay, checked in the server and again by a separate hook in Claude Code." },
            { t: "Error text is untrusted", d: "Hidden characters are removed, length is capped, and the text is labelled as data. The wording is still shown, because a person may need to read it." },
          ].map(({ t, d }) => (
            <div key={t} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">{t}</h3>
              <p className="text-gray-600 text-xs leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-500 text-xs mt-4 max-w-3xl leading-relaxed">
          Cleaning the text lowers the risk of a hidden instruction. It does not remove it. The confirmation step and the limits are
          what cap the damage if an AI is fooled.
        </p>
      </section>

      {/* EVALS */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-mono text-gray-400 mb-1">{"// how I check it"}</p>
            <h2 className="text-xl font-bold text-gray-900 mb-3">30 test questions, and a floor to beat</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Each question says which tool should be used first, which calls are forbidden, and what the answer must or must not say.
              They cover nine kinds of request, including ones that try to skip the practice run and ones that hide an instruction in error text.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              As a floor I wrote a simple keyword matcher. It is not an AI. It gets 19 of 30 right, makes 5 forbidden first calls, and fails every
              safety question. That tells me the questions can catch unsafe behaviour.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              A separate check reads the 8 tool descriptions for missing explanations: 0 findings.
            </p>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-5">
            <p className="text-indigo-400 font-mono text-xs font-bold mb-3">real output of <span className="text-slate-300">dlq-eval baseline</span> (excerpt)</p>
            <pre className="text-slate-300 text-xs leading-relaxed font-mono overflow-x-auto whitespace-pre">{baseline}</pre>
          </div>
        </div>
      </section>

      {/* CLAUDE CODE + API */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// what is in the repo"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-6">Beyond the server</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "MCP server", d: "Tools, a queue overview resource and two reusable prompts, with read-only and write hints on each tool." },
            { t: "Agent loop", d: "A bounded tool-use loop on the Claude Messages API with prompt caching and a structured final report." },
            { t: "Claude Code setup", d: "A triage skill, a subagent that can only read, and a hook that blocks replays unless the person turned them on." },
            { t: "Checks on every push", d: "Format, lint, strict type checking and 80 tests on Python 3.11 to 3.14 in GitHub Actions." },
          ].map(({ t, d }) => (
            <div key={t} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">{t}</h3>
              <p className="text-gray-600 text-xs leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LIMITS */}
      <section className="max-w-screen-xl mx-auto px-6 py-10 border-b border-gray-100">
        <div className="rounded-xl border border-amber-100 bg-amber-50 p-6 max-w-3xl">
          <h4 className="font-bold text-amber-800 text-xs uppercase tracking-wide mb-3">What I have not done</h4>
          <ul className="flex flex-col gap-2 text-sm text-amber-900">
            <li>&bull; No real AI model has been scored yet. The runner is written and tested with a fake connection, but I had no API key to run it.</li>
            <li>&bull; Everything was tested against an in-memory stand-in for dlq-triage, not a real deployment or real AWS queues.</li>
            <li>&bull; The Claude Code skill, subagent and hook are checked by tests, but I have not run them inside a live Claude Code session.</li>
            <li>&bull; Thirty questions is enough to find problems, not enough to rank models.</li>
          </ul>
        </div>
      </section>

      {/* HOW BUILT */}
      <section className="max-w-screen-xl mx-auto px-6 py-10">
        <p className="text-xs font-mono text-gray-400 mb-1">{"// how it was built"}</p>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Reading the SDK instead of assuming</h2>
        <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-3">
          The current MCP SDK changed a lot from the one most examples use. Asking the user to confirm something from inside a tool
          did not work the old way, so I read the installed library and rebuilt the confirmation to bind to the exact request.
          I tested that a replay is refused without a practice run, without the operator key, and without confirmation.
        </p>
        <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mb-6">
          I wrote this with an AI coding assistant, ran the code myself, and the numbers on this page come from commands I ran on it.
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/Sankartk/dlq-mcp" className="text-sm font-bold text-indigo-700 hover:text-indigo-600 transition-colors" target="_blank" rel="noopener noreferrer">Read the full README on GitHub &rarr;</a>
          <a href="/projects/dlq-triage" className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">The project it sits on: dlq-triage</a>
        </div>
      </section>
    </main>
  )
}
