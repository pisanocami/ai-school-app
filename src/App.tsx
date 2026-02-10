import { useState } from 'react'
import { ChevronDown, ChevronUp, Shield, Users, Mic, Youtube, Calendar, ArrowRight, CheckCircle, AlertTriangle, Building2, Sparkles } from 'lucide-react'

type WeekData = {
  week: number
  title: string
  description: string
  youDo: string
}

const weeks: WeekData[] = [
  { week: 1, title: 'First council moves to Notion', description: 'You see it structured and permanent.', youDo: 'Talk through a charter. Watch it appear in Notion.' },
  { week: 2, title: 'Alex validates competitor data', description: 'Using your council rules.', youDo: 'Review what the system found. Approve or adjust.' },
  { week: 3, title: 'YouTube expert modules', description: 'Module instructions built from transcripts.', youDo: 'Pick a module. Point to the best videos. Review output.' },
  { week: 4, title: 'Automated guardrails', description: 'Your non-negotiables enforced automatically.', youDo: 'Define the rules. The system enforces them.' },
  { week: 5, title: 'Team runs without you', description: 'Full analysis without asking you.', youDo: "Review the result. You didn't have to be in the room." },
  { week: 6, title: 'Multiple councils live', description: 'Cross-validation works.', youDo: 'Spot-check. Adjust. The system is learning.' },
  { week: 7, title: 'Real client report', description: 'Growth Signal report — built by the system.', youDo: 'Review. Approve. Ship.' },
  { week: 8, title: 'Poland. In person.', description: 'The playbook is complete.', youDo: "You own it. You don't need me anymore." },
]

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`px-5 py-10 md:px-8 md:py-16 ${className}`}>{children}</section>
}

function SectionTitle({ children, accent = 'amber' }: { children: React.ReactNode; accent?: string }) {
  const colors: Record<string, string> = {
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    indigo: 'text-indigo-400',
    rose: 'text-rose-400',
  }
  return <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${colors[accent] || colors.amber}`}>{children}</h2>
}

function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-sm leading-relaxed overflow-x-auto">
      {children}
    </div>
  )
}

function FlowLine({ label, value, dimLabel = false }: { label: string; value: string; dimLabel?: boolean }) {
  return (
    <div className="flex gap-2 items-baseline py-0.5">
      <span className={dimLabel ? 'text-slate-400' : 'text-slate-300'}>{label}</span>
      <span className="text-slate-600">→</span>
      <span className="text-amber-400/90">{value}</span>
    </div>
  )
}

function WeekCard({ data, isOpen, onToggle }: { data: WeekData; isOpen: boolean; onToggle: () => void }) {
  const isLast = data.week === 8
  return (
    <div
      className={`border rounded-xl transition-all duration-300 ${isLast ? 'border-amber-400/40 bg-amber-400/5' : 'border-slate-800 bg-slate-900/50'}`}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between p-4 cursor-pointer">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isLast ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
            {data.week}
          </div>
          <span className="font-semibold text-slate-100">{data.title}</span>
        </div>
        {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
      </div>
      {isOpen && (
        <div className="px-4 pb-4 pt-0 border-t border-slate-800/50">
          <p className="text-slate-400 text-sm mt-3">{data.description}</p>
          <div className="mt-3 flex items-start gap-2">
            <ArrowRight size={14} className="text-emerald-400 mt-1 shrink-0" />
            <p className="text-emerald-400 text-sm font-medium">{data.youDo}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [openWeek, setOpenWeek] = useState<number | null>(1)

  return (
    <div className="max-w-lg mx-auto min-h-screen pb-20">
      {/* Hero */}
      <section className="px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
          <Building2 size={14} />
          <span>Force of Nature x Growth Signal</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
          Your councils deserve a better house than ChatGPT.
        </h1>
        <p className="text-slate-400 text-lg">
          February &ndash; April 2026
        </p>
      </section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* What you already built */}
      <Section>
        <SectionTitle>What you already built</SectionTitle>
        <p className="text-slate-300 leading-relaxed mb-6">
          You built a governance system that works. A constitution. Councils with charters, seated members, non-negotiables, and optimization targets. Sub-domains that inherit from their parent. Cross-validation between councils.
        </p>
        <p className="text-slate-300 leading-relaxed mb-6">
          It works. It's insanely good. And it's trapped inside your personal ChatGPT.
        </p>
        <CodeBlock>
          <FlowLine label="your councils live in" value="ChatGPT projects you can't share" />
          <FlowLine label="your charters are captured" value="in threads only you can access" />
          <FlowLine label="alex needs your knowledge" value="but can't see your councils" />
          <FlowLine label="context resets" value="every time the thread gets too long" />
          <FlowLine label="the team operates" value="only when you're in the room" />
        </CodeBlock>
        <p className="text-slate-400 mt-6 text-sm leading-relaxed">
          The system isn't broken. The house is broken. Your councils need a permanent home &mdash; one the team can access, one that doesn't forget, one that scales without requiring your constant attention.
        </p>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* What we're doing */}
      <Section>
        <SectionTitle accent="emerald">What we're doing</SectionTitle>
        <p className="text-slate-300 leading-relaxed mb-6">
          We move your governance system out of ChatGPT and into infrastructure you own. Same councils. Same charters. Same rules. Better house.
        </p>

        <div className="flex items-center gap-2 overflow-x-auto py-4 text-sm">
          {['your voice', 'structured charter', 'Notion page', 'team access', 'modules run'].map((step, i) => (
            <div key={i} className="flex items-center gap-2 shrink-0">
              <span className={`px-3 py-1.5 rounded-lg ${i === 0 ? 'bg-emerald-500/20 text-emerald-400 font-medium' : 'bg-slate-800 text-slate-300'}`}>
                {step}
              </span>
              {i < 4 && <ArrowRight size={14} className="text-slate-600" />}
            </div>
          ))}
        </div>

        <p className="text-slate-300 leading-relaxed mt-6">
          You don't change how you think. You don't learn to code. You don't become a developer. You keep doing what you already do &mdash; and the system captures it.
        </p>

        <blockquote className="mt-6 border-l-2 border-amber-400/60 pl-4 py-2">
          <p className="text-amber-400/90 italic text-sm leading-relaxed">
            "I don't want to become you. I want to be more efficient doing what I already do."
          </p>
          <p className="text-slate-500 text-xs mt-1">&mdash; Susan, Feb 9</p>
        </blockquote>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* How it works */}
      <Section>
        <SectionTitle accent="indigo">How it works</SectionTitle>

        <div className="space-y-4">
          <div>
            <h3 className="text-slate-100 font-semibold mb-3 flex items-center gap-2">
              <Shield size={16} className="text-indigo-400" />
              What stays the same
            </h3>
            <CodeBlock>
              <FlowLine label="you define councils" value="your expertise, your judgment" />
              <FlowLine label="you set non-negotiables" value="your guardrails, your rules" />
              <FlowLine label="you approve everything" value="nothing moves without your OK" />
              <FlowLine label="you talk to your phone" value="voice-first, lightweight capture" />
            </CodeBlock>
          </div>

          <div>
            <h3 className="text-slate-100 font-semibold mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-400" />
              What changes
            </h3>
            <CodeBlock>
              <FlowLine label="charters live in" value="Notion, not ChatGPT threads" />
              <FlowLine label="the team accesses them" value="directly, without asking you" />
              <FlowLine label="modules get built from" value="YouTube experts + your council rules" />
              <FlowLine label="alex doesn't need to" value="learn martech (the system teaches him)" />
              <FlowLine label="context doesn't reset" value="every council has a permanent page" />
            </CodeBlock>
          </div>
        </div>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* YouTube module approach */}
      <Section>
        <SectionTitle accent="rose">The YouTube module approach</SectionTitle>
        <p className="text-slate-300 leading-relaxed mb-6">
          You had the insight: nothing we're building is new. Every module has been explained by experts on YouTube. The tutorials exist. The transcripts exist.
        </p>
        <p className="text-slate-300 leading-relaxed mb-6">
          The gap was always: someone still has to go do it. At scale, that's expensive. With AI, it's not.
        </p>

        <div className="space-y-3">
          {[
            { icon: <Shield size={14} />, text: 'Your council defines what the module should do', color: 'text-indigo-400' },
            { icon: <Youtube size={14} />, text: 'The system finds the 3 best YouTube videos', color: 'text-rose-400' },
            { icon: <Sparkles size={14} />, text: 'Transcripts become module instructions', color: 'text-amber-400' },
            { icon: <Users size={14} />, text: "Alex runs it — no martech experience needed", color: 'text-emerald-400' },
            { icon: <CheckCircle size={14} />, text: 'The council validates: output meets your standards', color: 'text-indigo-400' },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded-lg p-3">
              <div className={`shrink-0 ${step.color}`}>{step.icon}</div>
              <span className="text-slate-300 text-sm">{step.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* Roles */}
      <Section>
        <SectionTitle>How we work together</SectionTitle>

        <div className="space-y-3 mb-6">
          {[
            { role: 'You', desc: 'the architect, the governor, the one who sets the rules', color: 'bg-amber-400', textColor: 'text-slate-950' },
            { role: 'Nani', desc: 'the technical guide, the one who builds the house', color: 'bg-indigo-500', textColor: 'text-white' },
            { role: 'Alex', desc: 'the operator, the one who runs the modules', color: 'bg-emerald-500', textColor: 'text-white' },
          ].map((r, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className={`${r.color} ${r.textColor} text-xs font-bold px-3 py-1 rounded-full shrink-0 w-14 text-center`}>{r.role}</span>
              <span className="text-slate-300 text-sm">{r.desc}</span>
            </div>
          ))}
        </div>

        <div className="bg-amber-400/10 border border-amber-400/30 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-400 font-semibold text-sm">Watch intensity creep.</p>
            <p className="text-slate-400 text-xs mt-1">This program makes you more efficient. It does not make you do more work. If it ever feels like more work, we stop and fix it.</p>
          </div>
        </div>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* 8 Weeks */}
      <Section>
        <SectionTitle accent="emerald">The program &mdash; 8 Tuesdays</SectionTitle>
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
          <Calendar size={14} />
          <span>Every Tuesday. 60 minutes. You talk, the system captures.</span>
        </div>

        <div className="space-y-3">
          {weeks.map((w) => (
            <WeekCard
              key={w.week}
              data={w}
              isOpen={openWeek === w.week}
              onToggle={() => setOpenWeek(openWeek === w.week ? null : w.week)}
            />
          ))}
        </div>

        <div className="mt-6">
          <CodeBlock>
            <div className="text-slate-400 text-xs mb-2">every session:</div>
            <FlowLine label="you talk" value="the system structures" dimLabel />
            <FlowLine label="you review" value="the system adjusts" dimLabel />
            <FlowLine label="you approve" value="it becomes permanent" dimLabel />
            <FlowLine label="you leave" value="with something real the team can use tomorrow" dimLabel />
          </CodeBlock>
        </div>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* Before / After */}
      <Section>
        <SectionTitle accent="indigo">After 8 Tuesdays</SectionTitle>

        <div className="space-y-6">
          {[
            {
              title: 'Your councils',
              icon: <Shield size={16} />,
              items: [
                ['live permanently in', 'Notion, not ChatGPT threads'],
                ['are accessible to', 'the team, not just you'],
                ['enforce guardrails', 'automatically, every time'],
                ['scale to new domains', 'without you pasting charters'],
              ],
            },
            {
              title: 'Your modules',
              icon: <Youtube size={16} />,
              items: [
                ['are built from', 'expert knowledge (YouTube + your rules)'],
                ['are validated by', 'your council constraints'],
                ['run across clients', 'without anyone needing martech expertise'],
                ['produce output that', 'meets your standards, every time'],
              ],
            },
            {
              title: 'Your time',
              icon: <Mic size={16} />,
              items: [
                ['goes back to', 'building new councils, new ideas, new domains'],
                ["doesn't go to", 'repeating yourself, pasting context, reviewing basics'],
                ['is protected by', 'the system doing the operational work'],
              ],
            },
          ].map((group, gi) => (
            <div key={gi}>
              <h3 className="text-slate-100 font-semibold mb-3 flex items-center gap-2">
                <span className="text-indigo-400">{group.icon}</span>
                {group.title}
              </h3>
              <CodeBlock>
                {group.items.map(([label, value], i) => (
                  <FlowLine key={i} label={label} value={value} dimLabel />
                ))}
              </CodeBlock>
            </div>
          ))}
        </div>
      </Section>

      <div className="mx-5 md:mx-8 h-px bg-slate-800" />

      {/* Constitution */}
      <Section className="text-center">
        <div className="inline-flex items-center gap-2 text-amber-400/60 text-sm mb-4">
          <Shield size={14} />
          <span>The constitution stays yours</span>
        </div>

        <blockquote className="max-w-md mx-auto">
          <p className="text-amber-400/80 italic leading-relaxed">
            "Make sure my intelligence, judgment, values, creativity, humanity compound over time without requiring my constant attention."
          </p>
        </blockquote>

        <p className="text-slate-400 text-sm mt-6 max-w-sm mx-auto leading-relaxed">
          The system is the house. The constitution is the foundation. The councils are the rooms. We're just giving them a better address.
        </p>

        <div className="mt-10 text-slate-500 text-xs">
          Nani Pisano &middot; February 2026
        </div>
      </Section>
    </div>
  )
}
