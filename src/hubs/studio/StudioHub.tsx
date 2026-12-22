import React, { useState } from 'react';
import { Hammer, Shuffle, Database, Send } from 'lucide-react';
import { useZeyloq } from '../../core/store';

interface Blueprint {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  stack: string[];
  summary: string;
  schema: string;
  apis: string[];
}

const BLUEPRINTS: Blueprint[] = [
  { id: 'bp1', title: 'Campus Placement Tracker', level: 'Beginner', stack: ['React', 'Supabase', 'Tailwind'], summary: 'Track drives, eligibility, OA dates & reminders.', schema: 'drives(id, company, ctc, cutoff, deadline)\napps(id, user_id, drive_id, status)', apis: ['GET /drives', 'POST /apps', 'PATCH /apps/:id'] },
  { id: 'bp2', title: 'Expense Split Ledger', level: 'Beginner', stack: ['React', 'Node', 'PostgreSQL'], summary: 'Hostel bills with greedy minimum-cash-flow settlement.', schema: 'groups(id, name)\nexpenses(id, group_id, payer_id, amount)\nsplits(expense_id, user_id, share)', apis: ['POST /expenses', 'GET /groups/:id/settle'] },
  { id: 'bp3', title: 'URL Shortener + Analytics', level: 'Intermediate', stack: ['Go/Node', 'Redis', 'Postgres'], summary: 'Base62 short codes with click geo/device stats.', schema: 'links(code, target_url, clicks, expires_at)\nclicks(id, code, ua, ts)', apis: ['POST /links', 'GET /:code', 'GET /links/:code/stats'] },
  { id: 'bp4', title: 'AI PDF Quiz Generator', level: 'Intermediate', stack: ['React', 'FastAPI', 'LLM API'], summary: 'Upload syllabus notes, auto-generate timed MCQs.', schema: 'docs(id, title, pages)\nquizzes(id, doc_id, items_json, score)', apis: ['POST /upload', 'POST /generate-quiz'] },
  { id: 'bp5', title: 'Real-Time Code Collab Room', level: 'Advanced', stack: ['React', 'WebSockets', 'CRDT'], summary: 'Shared editor with live cursors and chat.', schema: 'rooms(id, lang, snapshot, updated_at)', apis: ['WS /room/:id', 'POST /room'] },
  { id: 'bp6', title: 'Smart Queue / Canteen App', level: 'Intermediate', stack: ['React', 'Node', 'Stripe/UPI'], summary: 'Live token queue to beat lunch rush.', schema: 'items(id, name, price, stock)\norders(id, token_no, status)', apis: ['POST /orders', 'PATCH /orders/:id/ready'] },
  { id: 'bp7', title: 'API Rate Limiter Middleware', level: 'Advanced', stack: ['Node/Go', 'Redis'], summary: 'Token-bucket & sliding-window limiter benchmarked.', schema: 'rate:{key} -> count + TTL in Redis', apis: ['USE /limiter', 'GET /metrics'] },
  { id: 'bp8', title: 'Resume JD Match Scanner', level: 'Beginner', stack: ['TypeScript', 'Browser-only'], summary: 'Private client-side keyword diff & verb audit.', schema: 'versions(id, name, content_json)', apis: ['Local compute — zero upload'] },
  { id: 'bp9', title: 'Multi-Tenant SaaS Boilerplate', level: 'Advanced', stack: ['Next.js', 'Supabase RLS'], summary: 'Auth, org invites, role checks & audit logs.', schema: 'orgs(id, slug)\nmembers(org_id, user_id, role)\naudit(id, action, ts)', apis: ['POST /orgs', 'POST /invites'] },
  { id: 'bp10', title: 'Habit + Exam Mode Planner', level: 'Beginner', stack: ['React', 'LocalStorage/Cloud'], summary: 'Pause streaks gracefully during university exams.', schema: 'habits(id, title, paused)\nlogs(habit_id, day, done)', apis: ['GET /today', 'POST /toggle'] }
];

const TWISTS = [
  'Add offline-first sync with queued retries.',
  'Enforce strict keyboard navigation (0 mouse needed).',
  'Add CSV/JSON export with clean timestamps.',
  'Add rate limiting (30 req/min) & error toast states.',
  'Support bilingual EN/HI toggle across all labels.',
  'Benchmark & reduce initial load under 150 KB gzipped.'
];

export const StudioHub: React.FC = () => {
  const { state, addStudioSubmission } = useZeyloq();
  const [selectedId, setSelectedId] = useState(BLUEPRINTS[0].id);
  const [twist, setTwist] = useState(TWISTS[0]);
  const [repoUrl, setRepoUrl] = useState('');

  const bp = BLUEPRINTS.find((b) => b.id === selectedId) ?? BLUEPRINTS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;
    addStudioSubmission(bp.id, repoUrl.trim());
    setRepoUrl('');
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#4aff8a] uppercase mb-2 flex items-center gap-2">
            <Hammer className="h-3.5 w-3.5" /> 04 · Project Studio
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">10 Build Blueprints + Schema</h1>
          <p className="text-sm text-white/65 mt-2">Real database schemas, endpoints, twist prompts, and GitHub build log.</p>
        </div>
        <button
          onClick={() => setTwist(TWISTS[Math.floor(Math.random() * TWISTS.length)])}
          className="inline-flex items-center gap-2 rounded-full border border-[#4aff8a]/40 bg-[#4aff8a]/15 px-4 py-2 text-xs font-medium text-[#4aff8a] hover:bg-[#4aff8a]/25"
        >
          <Shuffle className="h-3.5 w-3.5" /> Twist Generator
        </button>
      </div>

      <div className="glass-panel rounded-xl px-4 py-3 text-xs text-white/85 flex items-center gap-2">
        <span className="font-mono text-[#ffd479] uppercase">Active Twist:</span> {twist}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-2 lg:col-span-2 max-h-[520px] overflow-y-auto pr-1">
          {BLUEPRINTS.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full rounded-xl border p-3.5 text-left transition ${
                selectedId === item.id
                  ? 'border-[#4aff8a] bg-[#4aff8a]/10'
                  : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
              }`}
            >
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-[#4aff8a]">{item.level}</span>
                <span className="text-white/45">{item.stack.join(' · ')}</span>
              </div>
              <div className="mt-1 font-semibold text-sm">{item.title}</div>
            </button>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-5 lg:col-span-3 space-y-4">
          <div>
            <div className="text-xs font-mono text-[#4aff8a] uppercase">{bp.level}</div>
            <h2 className="text-2xl font-bold mt-0.5">{bp.title}</h2>
            <p className="text-sm text-white/70 mt-1">{bp.summary}</p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-[#2cf3ff]">
              <Database className="h-3.5 w-3.5" /> Database Schema
            </div>
            <pre className="rounded-xl border border-white/10 bg-black/60 p-3 text-xs font-mono text-[#4aff8a] overflow-x-auto whitespace-pre-wrap">
              {bp.schema}
            </pre>
          </div>

          <div>
            <div className="text-xs font-mono uppercase text-[#b16dff] mb-1.5">Core API Endpoints</div>
            <div className="flex flex-wrap gap-2">
              {bp.apis.map((api) => (
                <code key={api} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/90">
                  {api}
                </code>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="pt-2 flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="Paste GitHub repo URL to log (+40 XP)..."
              className="flex-1 rounded-xl border border-white/15 bg-black/50 px-3.5 py-2 text-sm outline-none focus:border-[#4aff8a]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#4aff8a] px-4 py-2 text-sm font-semibold text-black hover:brightness-110"
            >
              <Send className="h-3.5 w-3.5" /> Log Build
            </button>
          </form>

          {state.studioSubmissions.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <div className="text-[11px] font-mono text-white/50 uppercase">Your Logged Builds</div>
              {state.studioSubmissions.slice(0, 4).map((s) => (
                <div key={s.id} className="flex justify-between text-xs bg-white/5 rounded-lg px-3 py-1.5">
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-[#2cf3ff] hover:underline truncate max-w-[75%]">
                    {s.url}
                  </a>
                  <span className="text-white/45 font-mono">{s.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudioHub;
