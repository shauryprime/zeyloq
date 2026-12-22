import React, { useState } from 'react';
import { Award, Copy, Download, Calculator, Braces, RotateCcw } from 'lucide-react';
import { getRank } from '../../core/hubs';
import { useZeyloq } from '../../core/store';

export const IdentityHub: React.FC = () => {
  const { state, resetDemo } = useZeyloq();
  const rank = getRank(state.xp);
  const [copied, setCopied] = useState(false);

  // Micro-tool 1: CGPA -> %
  const [cgpa, setCgpa] = useState(8.2);
  const [scale, setScale] = useState<'aktu' | 'cbse'>('aktu');
  const pct = (cgpa * (scale === 'aktu' ? 10 : 9.5)).toFixed(1);

  // Micro-tool 2: CTC -> Monthly In-Hand estimator (simplified India fresher estimate)
  const [ctcLpa, setCtcLpa] = useState(8);
  const monthlyEst = Math.round((ctcLpa * 100000 * 0.78) / 12);

  // Micro-tool 3: JSON Formatter/Validator
  const [jsonIn, setJsonIn] = useState('{"brand":"Zeyloq","lazyLoaded":true,"hubs":10}');
  const [jsonOut, setJsonOut] = useState('');
  const [jsonErr, setJsonErr] = useState('');

  const formatJson = () => {
    try {
      setJsonOut(JSON.stringify(JSON.parse(jsonIn), null, 2));
      setJsonErr('');
    } catch (e) {
      setJsonErr((e as Error).message);
      setJsonOut('');
    }
  };

  const summary = `ZEYLOQ Proof-of-Work · ${rank.label} (${state.xp} XP) | ${state.completedNodes.length} Roadmap Nodes | ${state.solvedDsa.length} DSA Patterns | ${state.kanban.length} Opportunities Tracked | ${state.joinedSquads.length} Squads`;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'zeyloq-progress.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <p className="font-mono text-xs tracking-[0.28em] text-[#ffd479] uppercase mb-2 flex items-center gap-2">
          <Award className="h-3.5 w-3.5" /> 10 · Identity & Micro-Tools
        </p>
        <h1 className="text-3xl md:text-5xl font-bold">Proof-of-Work & Daily Tools</h1>
      </div>

      {/* Proof-of-Work Card */}
      <div className="glass-panel rounded-2xl p-6 space-y-4 border-[#ffd479]/35">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest" style={{ color: rank.color }}>
              Rank · {rank.label}
            </div>
            <div className="text-2xl font-bold mt-1">{state.goal} Builder</div>
            <div className="text-xs text-white/60 mt-0.5">{state.year} · {state.dailyHours}h/day plan</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                navigator.clipboard?.writeText(summary);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd479] px-4 py-2 text-xs font-semibold text-black"
            >
              <Copy className="h-3.5 w-3.5" /> {copied ? 'Copied!' : 'Copy Summary'}
            </button>
            <button
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" /> Backup JSON
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          {[
            { l: 'Total XP', v: state.xp, c: '#4aff8a' },
            { l: 'Nodes Done', v: state.completedNodes.length, c: '#2cf3ff' },
            { l: 'DSA Solved', v: state.solvedDsa.length, c: '#b16dff' },
            { l: 'Tracked Jobs', v: state.kanban.length, c: '#ffd479' },
            { l: 'Squads', v: state.joinedSquads.length, c: '#4aff8a' }
          ].map((stat) => (
            <div key={stat.l} className="rounded-xl bg-white/5 p-3">
              <div className="font-mono text-2xl font-bold" style={{ color: stat.c }}>{stat.v}</div>
              <div className="text-[11px] text-white/55 mt-0.5">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Browser-Side Micro-Tools */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#2cf3ff]">
            <Calculator className="h-4 w-4" /> CGPA → Percentage
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={cgpa}
              onChange={(e) => setCgpa(Number(e.target.value))}
              className="w-24 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none"
            />
            <select
              value={scale}
              onChange={(e) => setScale(e.target.value as 'aktu' | 'cbse')}
              className="flex-1 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-xs outline-none"
            >
              <option value="aktu">AKTU (×10)</option>
              <option value="cbse">Standard (×9.5)</option>
            </select>
          </div>
          <div className="text-3xl font-mono font-bold text-[#4aff8a]">{pct}%</div>
        </div>

        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#ffd479]">
            <Calculator className="h-4 w-4" /> CTC → Monthly In-Hand
          </div>
          <label className="block text-xs text-white/60">
            Annual CTC: <span className="text-white font-mono">₹{ctcLpa} LPA</span>
            <input
              type="range"
              min={3}
              max={40}
              value={ctcLpa}
              onChange={(e) => setCtcLpa(Number(e.target.value))}
              className="w-full accent-[#ffd479] mt-2"
            />
          </label>
          <div className="text-3xl font-mono font-bold text-[#ffd479]">
            ~₹{monthlyEst.toLocaleString('en-IN')}/mo
          </div>
          <p className="text-[11px] text-white/50">Rough estimate assuming ~78% fixed take-home before custom deductions.</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#b16dff]">
            <Braces className="h-4 w-4" /> JSON Formatter
          </div>
          <textarea
            rows={3}
            value={jsonIn}
            onChange={(e) => setJsonIn(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/50 p-2 text-xs font-mono outline-none"
          />
          <button
            onClick={formatJson}
            className="rounded-lg bg-[#b16dff]/25 border border-[#b16dff]/50 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#b16dff]/35"
          >
            Validate & Pretty Print
          </button>
          {jsonErr && <div className="text-[11px] text-[#ff6b81]">{jsonErr}</div>}
          {jsonOut && (
            <pre className="rounded-lg bg-black/60 p-2 text-[10px] font-mono text-[#4aff8a] max-h-24 overflow-auto">
              {jsonOut}
            </pre>
          )}
        </div>
      </div>

      {/* Reset Local Workspace */}
      <div className="flex justify-end">
        <button
          onClick={resetDemo}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/60 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Local Progress
        </button>
      </div>
    </div>
  );
};

export default IdentityHub;
