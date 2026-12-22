import React, { useEffect, useState } from 'react';
import { Flame, PauseCircle, PlayCircle, RotateCcw, CheckCircle2, Circle, Timer, BarChart3, ArrowRight } from 'lucide-react';
import { HUBS, getRank, type HubId } from '../../core/hubs';
import { useZeyloq } from '../../core/store';

interface Props {
  onOpenHub: (id: HubId) => void;
  onOpenTunnel: () => void;
}

const FOCUS_TASKS: Record<string, string> = {
  'Full-Stack / SDE': 'Build one REST CRUD endpoint + solve 1 Sliding Window problem',
  'Data / AI Engineer': 'Write a SQL window function query + clean 1 Kaggle CSV notebook',
  'Cloud / DevOps': 'Dockerize a Node/Python app and run a multi-stage build locally',
  'Cybersecurity': 'Analyze HTTP headers on a test lab and complete 1 OWASP room'
};

export const CommandHub: React.FC<Props> = ({ onOpenHub, onOpenTunnel }) => {
  const { state, updateState, toggleMicro, addXp } = useZeyloq();
  const rank = getRank(state.xp);
  const progressPct = Math.min(100, Math.round((state.xp / rank.next) * 100));

  // Pomodoro 25/5 Focus Timer
  const [pomoSec, setPomoSec] = useState(25 * 60);
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>('focus');
  const [pomoRunning, setPomoRunning] = useState(false);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = setInterval(() => {
      setPomoSec((s) => {
        if (s <= 1) {
          setPomoRunning(false);
          if (pomoMode === 'focus') addXp(25);
          const next = pomoMode === 'focus' ? 'break' : 'focus';
          setPomoMode(next);
          return next === 'focus' ? 25 * 60 : 5 * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [pomoRunning, pomoMode, addXp]);

  const mm = String(Math.floor(pomoSec / 60)).padStart(2, '0');
  const ss = String(pomoSec % 60).padStart(2, '0');

  const micros = [
    'Review 1 roadmap node (15 min)',
    'Solve or dry-run 1 DSA pattern (25 min)',
    'Update 1 bullet or project note (10 min)'
  ];

  const todayTask = FOCUS_TASKS[state.goal] ?? FOCUS_TASKS['Full-Stack / SDE'];
  const weeklyDone = state.completedNodes.length + state.solvedDsa.length + state.microDone.filter(Boolean).length;
  const weeklyGoal = Math.max(7, state.dailyHours * 5);
  const weeklyPct = Math.min(100, Math.round((weeklyDone / weeklyGoal) * 100));

  return (
    <div className="space-y-6 pb-16">
      {/* Hero */}
      <section className="pt-4 md:pt-8 max-w-3xl">
        <p className="font-mono text-xs tracking-[0.28em] text-[#4aff8a] uppercase mb-3">
          {state.lang === 'hi' ? '01 · कमांड सेंटर' : '01 · Command Center'}
        </p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.04] neon-text">
          {state.lang === 'hi'
            ? 'सिर्फ आज का 1 काम। ज़ीरो शोर।'
            : 'One clear move today. Zero noise.'}
        </h1>
        <p className="mt-4 text-base md:text-lg text-white/70 max-w-xl">
          {state.lang === 'hi'
            ? 'Zeyloq तुम्हारे 10 करियर हब को एक तेज़, 3D ऑपरेटिंग सिस्टम में जोड़ता है — हर टैब सिर्फ तभी लोड होता है जब तुम खोलते हो।'
            : 'Zeyloq connects all 10 career hubs in one lightweight 3D workspace — every hub loads on demand as you open it.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onOpenTunnel}
            className="inline-flex items-center gap-2 rounded-full bg-[#4aff8a] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
          >
            {state.lang === 'hi' ? 'सभी 10 हब खोलें' : 'Explore All 10 Hubs'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => updateState('examMode', !state.examMode)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${
              state.examMode
                ? 'border-[#ffd479] bg-[#ffd479]/15 text-[#ffd479]'
                : 'border-white/20 bg-white/5 text-white/80 hover:bg-white/10'
            }`}
          >
            <PauseCircle className="h-4 w-4" />
            {state.examMode ? 'Exam Mode: Paused' : 'Exam Mode Pause'}
          </button>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Calibration + Today's 1 Task */}
        <div className="glass-panel rounded-2xl p-5 lg:col-span-2 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-mono uppercase tracking-widest text-white/70">
              {state.lang === 'hi' ? 'कैलिब्रेशन और आज का टास्क' : 'Calibration & Today’s Focus'}
            </h2>
            <span className="rounded-full bg-[#4aff8a]/15 px-3 py-1 text-xs font-mono text-[#4aff8a]">
              {rank.label} · {state.xp} XP
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-xs text-white/60 space-y-1">
              <span>Year</span>
              <select
                value={state.year}
                onChange={(e) => updateState('year', e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none"
              >
                {['1st Year', '2nd Year', '3rd Year', 'Final Year', 'Fresher'].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </label>
            <label className="text-xs text-white/60 space-y-1">
              <span>Primary Goal</span>
              <select
                value={state.goal}
                onChange={(e) => updateState('goal', e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none"
              >
                {Object.keys(FOCUS_TASKS).map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>
            <label className="text-xs text-white/60 space-y-1">
              <span>Daily Time ({state.dailyHours}h)</span>
              <input
                type="range"
                min={1}
                max={6}
                value={state.dailyHours}
                onChange={(e) => updateState('dailyHours', Number(e.target.value))}
                className="w-full accent-[#4aff8a] mt-2"
              />
            </label>
          </div>

          <div className="rounded-xl border border-[#4aff8a]/25 bg-[#4aff8a]/5 p-4">
            <div className="text-xs font-mono text-[#4aff8a] uppercase tracking-wider mb-1">
              {state.examMode ? 'Exam Mode Active — Streaks Protected' : 'Today’s Single Priority'}
            </div>
            <p className="text-base font-medium text-white">
              {state.examMode
                ? 'Focus on semester exams right now. Zero streak penalty until you unpause.'
                : todayTask}
            </p>
          </div>

          <div className="space-y-2">
            {micros.map((label, idx) => {
              const done = state.microDone[idx];
              return (
                <button
                  key={label}
                  onClick={() => toggleMicro(idx as 0 | 1 | 2)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                    done
                      ? 'border-[#4aff8a]/35 bg-[#4aff8a]/10 text-white'
                      : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.07]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#4aff8a] shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-white/40 shrink-0" />
                  )}
                  <span className={done ? 'line-through opacity-80' : ''}>{label}</span>
                  <span className="ml-auto font-mono text-xs text-[#4aff8a]">+15 XP</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Pomodoro + XP */}
        <div className="space-y-4">
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#2cf3ff]">
                <Timer className="h-4 w-4" />
                {pomoMode === 'focus' ? 'Focus Timer' : 'Short Break'}
              </div>
              <span className="flex items-center gap-1 text-xs font-mono text-[#ffd479]">
                <Flame className="h-3.5 w-3.5" /> {state.streak}d
              </span>
            </div>
            <div className="text-4xl font-mono font-bold tracking-wider text-center py-2">
              {mm}:{ss}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPomoRunning((r) => !r)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2cf3ff]/20 border border-[#2cf3ff]/40 py-2 text-sm font-medium text-[#2cf3ff] hover:bg-[#2cf3ff]/30"
              >
                {pomoRunning ? <PauseCircle className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                {pomoRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setPomoRunning(false);
                  setPomoSec(pomoMode === 'focus' ? 25 * 60 : 5 * 60);
                }}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white/75 hover:bg-white/10"
                title="Reset"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#b16dff]">
              <BarChart3 className="h-4 w-4" /> Weekly Reality Report
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-white/70">
                <span>Progress to {rank.label} cap</span>
                <span className="font-mono">{state.xp}/{rank.next} XP</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-[#4aff8a]" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-white/70">
                <span>Weekly action load</span>
                <span className="font-mono">{weeklyPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-[#b16dff]" style={{ width: `${weeklyPct}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
              <div className="rounded-lg bg-white/5 p-2">
                <div className="font-mono text-base font-bold text-[#2cf3ff]">{state.completedNodes.length}</div>
                <div className="text-white/50">Nodes</div>
              </div>
              <div className="rounded-lg bg-white/5 p-2">
                <div className="font-mono text-base font-bold text-[#4aff8a]">{state.solvedDsa.length}</div>
                <div className="text-white/50">DSA</div>
              </div>
              <div className="rounded-lg bg-white/5 p-2">
                <div className="font-mono text-base font-bold text-[#ffd479]">{state.kanban.length}</div>
                <div className="text-white/50">Tracked</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Launch Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {HUBS.slice(1, 6).map((h) => (
          <button
            key={h.id}
            onClick={() => onOpenHub(h.id)}
            className="glass-panel rounded-xl p-4 text-left transition hover:-translate-y-0.5"
          >
            <div className="font-mono text-xs" style={{ color: h.accent }}>{h.num}</div>
            <div className="mt-1 font-semibold text-sm">{h.title}</div>
            <div className="mt-1 text-xs text-white/55 line-clamp-2">{h.tagline}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CommandHub;
