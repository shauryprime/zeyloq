import React, { useState } from 'react';
import { Radar, Bookmark, Trash2, Search } from 'lucide-react';
import { useZeyloq, type KanbanStage } from '../../core/store';

const FEED = [
  { id: 'rad-1', title: 'SDE Intern (Summer)', company: 'Razorpay', type: 'Internship' as const, meta: 'Bengaluru / Hybrid · Stipend band competitive' },
  { id: 'rad-2', title: 'Smart India Hackathon', company: 'MoE India', type: 'Hackathon' as const, meta: 'National · Team of 6 · Software/Hardware' },
  { id: 'rad-3', title: 'Associate Engineer', company: 'Zoho', type: 'Full-Time' as const, meta: 'Chennai / Remote · Direct coding test' },
  { id: 'rad-4', title: 'Frontend Developer Intern', company: 'Postman', type: 'Internship' as const, meta: 'Remote · React + TypeScript focus' },
  { id: 'rad-5', title: 'Open Source Mentorship', company: 'LFX / GSoC Prep', type: 'Update' as const, meta: 'Global · Build small PRs early' },
  { id: 'rad-6', title: 'Cloud Trainee Engineer', company: 'Nutanix', type: 'Full-Time' as const, meta: 'Pune / Bengaluru · Linux & Networking' }
];

const STAGES: { key: KanbanStage; label: string; color: string }[] = [
  { key: 'saved', label: 'Saved', color: '#9ca3af' },
  { key: 'applied', label: 'Applied', color: '#2cf3ff' },
  { key: 'oa', label: 'OA Test', color: '#b16dff' },
  { key: 'interview', label: 'Interview', color: '#ffd479' },
  { key: 'offer', label: 'Offer', color: '#4aff8a' }
];

export const RadarHub: React.FC = () => {
  const { state, addOrMoveKanban, removeKanban } = useZeyloq();
  const [query, setQuery] = useState('');

  const filtered = FEED.filter(
    (f) =>
      f.title.toLowerCase().includes(query.toLowerCase()) ||
      f.company.toLowerCase().includes(query.toLowerCase()) ||
      f.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#4aff8a] uppercase mb-2 flex items-center gap-2">
            <Radar className="h-3.5 w-3.5" /> 08 · Opportunities Radar
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">Feed + 5-Stage Kanban</h1>
        </div>
        <div className="relative">
          <Search className="h-4 w-4 text-white/40 absolute left-3 top-2.5" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter opportunities..."
            className="rounded-full border border-white/15 bg-black/50 pl-9 pr-4 py-2 text-xs outline-none focus:border-[#4aff8a]"
          />
        </div>
      </div>

      {/* Curated Feed */}
      <div className="grid gap-3 md:grid-cols-3">
        {filtered.map((item) => {
          const saved = state.kanban.some((k) => k.id === item.id);
          return (
            <div key={item.id} className="glass-panel rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#4aff8a] uppercase">{item.type}</span>
                <span className="text-white/50">{item.company}</span>
              </div>
              <div className="font-semibold text-sm">{item.title}</div>
              <div className="text-xs text-white/60">{item.meta}</div>
              <button
                onClick={() => (saved ? removeKanban(item.id) : addOrMoveKanban(item))}
                className={`mt-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] transition ${
                  saved
                    ? 'border-[#4aff8a]/50 bg-[#4aff8a]/15 text-[#4aff8a]'
                    : 'border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
                }`}
              >
                <Bookmark className="h-3 w-3" /> {saved ? 'Tracked in Kanban' : 'Save to Kanban (+10 XP)'}
              </button>
            </div>
          );
        })}
      </div>

      {/* 5-Stage Kanban Board */}
      <div className="space-y-2">
        <h2 className="text-sm font-mono uppercase tracking-wider text-white/70">5-Stage Application Tracker</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((st) => {
            const items = state.kanban.filter((k) => k.stage === st.key);
            return (
              <div key={st.key} className="glass-panel rounded-xl p-3 space-y-2 min-h-[160px]">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span style={{ color: st.color }}>{st.label}</span>
                  <span className="text-white/45">{items.length}</span>
                </div>
                {items.map((k) => (
                  <div key={k.id} className="rounded-lg border border-white/10 bg-black/50 p-2.5 space-y-2">
                    <div className="flex justify-between gap-1">
                      <div className="text-xs font-medium leading-tight">{k.title}</div>
                      <button onClick={() => removeKanban(k.id)} className="text-white/35 hover:text-[#ff6b81]">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="text-[10px] text-white/50">{k.company}</div>
                    <select
                      value={k.stage}
                      onChange={(e) => addOrMoveKanban({ ...k, stage: e.target.value as KanbanStage })}
                      className="w-full rounded border border-white/15 bg-black/70 px-1.5 py-1 text-[10px] outline-none"
                    >
                      {STAGES.map((opt) => (
                        <option key={opt.key} value={opt.key}>Move → {opt.label}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RadarHub;
