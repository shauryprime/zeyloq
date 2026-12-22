import React, { useState } from 'react';
import { GitBranch, CheckCircle2, Circle, StickyNote } from 'lucide-react';
import { useZeyloq } from '../../core/store';

interface Track {
  id: string;
  name: string;
  phases: { title: string; nodes: string[] }[];
}

const TRACKS: Track[] = [
  {
    id: 'fs',
    name: 'Full-Stack Web',
    phases: [
      { title: 'Phase 1 · Foundations', nodes: ['HTML5 Semantic', 'Modern CSS / Flex', 'JavaScript ES6+', 'Git & GitHub'] },
      { title: 'Phase 2 · Frontend', nodes: ['React Hooks', 'TypeScript Basics', 'Tailwind CSS', 'State Management'] },
      { title: 'Phase 3 · Backend', nodes: ['Node & Express', 'REST APIs', 'PostgreSQL & SQL', 'JWT Auth'] },
      { title: 'Phase 4 · Ship', nodes: ['Docker Basics', 'Testing (Vitest)', 'Vercel/Cloud Deploy', 'CI/CD Pipeline'] }
    ]
  },
  {
    id: 'ai',
    name: 'AI / GenAI',
    phases: [
      { title: 'Phase 1 · Python Core', nodes: ['Python Clean Code', 'NumPy & Pandas', 'Stats & Probability', 'SQL Basics'] },
      { title: 'Phase 2 · ML Core', nodes: ['Linear/Log Reg', 'Trees & XGBoost', 'Model Eval Metrics', 'Feature Eng.'] },
      { title: 'Phase 3 · Deep & LLM', nodes: ['PyTorch Basics', 'Transformers Intro', 'Embeddings & RAG', 'Prompt Evals'] },
      { title: 'Phase 4 · Deploy', nodes: ['FastAPI Serving', 'Vector DBs', 'Latency & Cost', 'Portfolio Case Study'] }
    ]
  },
  {
    id: 'dsa',
    name: 'DSA Placement',
    phases: [
      { title: 'Phase 1 · Linear', nodes: ['Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stack & Queue'] },
      { title: 'Phase 2 · Search/List', nodes: ['Binary Search', 'Linked Lists', 'Recursion', 'Backtracking'] },
      { title: 'Phase 3 · Non-Linear', nodes: ['Binary Trees', 'BST & Heaps', 'Graphs BFS/DFS', 'Shortest Path'] },
      { title: 'Phase 4 · Mastery', nodes: ['1D DP Patterns', '2D DP & Grid', 'Greedy & Intervals', 'Mock Contests'] }
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    phases: [
      { title: 'Phase 1 · Systems', nodes: ['Linux CLI', 'Networking TCP/HTTP', 'Bash Scripting', 'SSH & Firewalls'] },
      { title: 'Phase 2 · Containers', nodes: ['Dockerfiles', 'Docker Compose', 'Image Optimization', 'Registries'] },
      { title: 'Phase 3 · Cloud', nodes: ['AWS IAM & VPC', 'EC2 & S3', 'Managed DBs', 'Terraform IaC'] },
      { title: 'Phase 4 · Scale', nodes: ['Kubernetes Pods', 'Helm Charts', 'Prometheus/Grafana', 'GitHub Actions'] }
    ]
  },
  {
    id: 'sec',
    name: 'Cybersecurity',
    phases: [
      { title: 'Phase 1 · Basics', nodes: ['TCP/IP & DNS', 'Linux Internals', 'Python Scripting', 'HTTP Deep Dive'] },
      { title: 'Phase 2 · Web Sec', nodes: ['OWASP Top 10', 'Burp Suite', 'XSS & CSRF', 'SQL Injection'] },
      { title: 'Phase 3 · Defense', nodes: ['SIEM Basics', 'Log Analysis', 'IAM Hardening', 'Incident Response'] },
      { title: 'Phase 4 · Labs', nodes: ['TryHackMe Path', 'CTF Writeups', 'Vuln Reporting', 'Sec Portfolio'] }
    ]
  },
  {
    id: 'data',
    name: 'Data Analytics',
    phases: [
      { title: 'Phase 1 · Core', nodes: ['Excel Formulas', 'Pivot Tables', 'SQL Joins', 'Window Functions'] },
      { title: 'Phase 2 · BI', nodes: ['Power BI Basics', 'DAX Measures', 'Dashboard UX', 'Storytelling'] },
      { title: 'Phase 3 · Python', nodes: ['Pandas Cleaning', 'Matplotlib/Seaborn', 'EDA Workflow', 'A/B Testing'] },
      { title: 'Phase 4 · Casework', nodes: ['Retail Case Study', 'SaaS Churn Deck', 'Resume Metrics', 'Mock Interviews'] }
    ]
  }
];

export const RoadmapsHub: React.FC = () => {
  const { state, toggleNode, setRoadmapNote } = useZeyloq();
  const [activeTrackId, setActiveTrackId] = useState(TRACKS[0].id);

  const track = TRACKS.find((t) => t.id === activeTrackId) ?? TRACKS[0];
  const totalNodes = track.phases.length * 4;
  const doneInTrack = track.phases.reduce((acc, p, pi) => {
    return acc + p.nodes.filter((_, ni) => state.completedNodes.includes(`${track.id}-${pi + 1}-${ni + 1}`)).length;
  }, 0);
  const remaining = totalNodes - doneInTrack;
  const estWeeks = Math.max(0, Math.ceil((remaining * 2.5) / Math.max(1, state.dailyHours * 5)));

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#2cf3ff] uppercase mb-2 flex items-center gap-2">
            <GitBranch className="h-3.5 w-3.5" /> 03 · Roadmaps
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">6 Tracks · 96 Interactive Nodes</h1>
          <p className="text-sm text-white/65 mt-2">
            Every checked node adds <span className="text-[#4aff8a] font-mono">+25 XP</span> and updates your live ETA.
          </p>
        </div>
        <div className="glass-panel rounded-xl px-4 py-3 text-right">
          <div className="font-mono text-xs text-white/50">Track ETA ({state.dailyHours}h/day)</div>
          <div className="font-mono text-xl font-bold text-[#2cf3ff]">
            {remaining === 0 ? 'Complete!' : `~${estWeeks} weeks`}
          </div>
          <div className="text-[11px] text-white/55">{doneInTrack}/{totalNodes} done</div>
        </div>
      </div>

      {/* Track Tabs */}
      <div className="flex flex-wrap gap-2">
        {TRACKS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTrackId(t.id)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
              activeTrackId === t.id
                ? 'border-[#2cf3ff] bg-[#2cf3ff]/20 text-white'
                : 'border-white/15 bg-white/5 text-white/65 hover:bg-white/10'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* 4 Phases */}
      <div className="grid gap-4 md:grid-cols-2">
        {track.phases.map((phase, pi) => (
          <div key={phase.title} className="glass-panel rounded-2xl p-5 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#2cf3ff]">{phase.title}</h2>
            <div className="space-y-2">
              {phase.nodes.map((node, ni) => {
                const nodeId = `${track.id}-${pi + 1}-${ni + 1}`;
                const done = state.completedNodes.includes(nodeId);
                return (
                  <button
                    key={nodeId}
                    onClick={() => toggleNode(nodeId)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      done
                        ? 'border-[#4aff8a]/40 bg-[#4aff8a]/10 text-white'
                        : 'border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.07]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#4aff8a] shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-white/40 shrink-0" />
                    )}
                    <span className={done ? 'line-through opacity-80' : ''}>{node}</span>
                    <span className="ml-auto font-mono text-[11px] text-[#4aff8a]">+25</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Personal Notes Drawer */}
      <div className="glass-panel rounded-2xl p-5 space-y-2">
        <label className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ffd479]">
          <StickyNote className="h-4 w-4" /> Personal Notes — {track.name}
        </label>
        <textarea
          rows={3}
          value={state.roadmapNotes[track.id] ?? ''}
          onChange={(e) => setRoadmapNote(track.id, e.target.value)}
          placeholder="Save links, revision traps, or weak topics for this track (auto-saved on device)..."
          className="w-full rounded-xl border border-white/15 bg-black/40 p-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#2cf3ff]"
        />
      </div>
    </div>
  );
};

export default RoadmapsHub;
