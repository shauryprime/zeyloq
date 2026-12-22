import React from 'react';
import { Users, BookMarked, CheckCircle2, Flame } from 'lucide-react';
import { useZeyloq } from '../../core/store';

const SQUADS = [
  { id: 'sq-1', name: 'DSA Daily 7AM', members: 142, vibe: '1 pattern/day before college' },
  { id: 'sq-2', name: 'Full-Stack Shippers', members: 98, vibe: '1 deployed demo every Sunday' },
  { id: 'sq-3', name: 'AI / RAG Builders', members: 76, vibe: 'Python, FastAPI & eval notes' },
  { id: 'sq-4', name: 'AKTU Exam + Prep', members: 164, vibe: 'Balance semester marks + skills' },
  { id: 'sq-5', name: 'Cloud & Linux Crew', members: 61, vibe: 'Docker, AWS & Homelab logs' },
  { id: 'sq-6', name: 'Resume Roast Circle', members: 89, vibe: 'Weekly 1-page ATS reviews' }
];

const DIARIES = [
  { role: 'SDE-1 @ Product Startup', route: 'Tier-3 B.Tech → Off-Campus', lesson: 'Stopped chasing 500 random problems; mastered 60 pattern questions + 2 live deployed projects with real users.' },
  { role: 'Backend Intern → PPO', route: '2nd Year Hackathon Track', lesson: 'Built a campus tool that classmates actually used, which gave me concrete metrics to talk about for 25 minutes.' },
  { role: 'Data Analyst', route: 'SQL + Power BI Focus', lesson: 'Two crisp retail & SaaS case studies beat 12 generic course certificates.' },
  { role: 'Cloud Trainee', route: 'Linux + Docker Lab', lesson: 'Documented every broken deployment on GitHub README — interviewers loved the troubleshooting clarity.' },
  { role: 'Frontend Engineer', route: 'UI Craft + TS', lesson: 'Kept mobile performance fast and learned to explain state trade-offs calmly instead of memorizing buzzwords.' }
];

export const GuildHub: React.FC = () => {
  const { state, toggleSquad } = useZeyloq();

  return (
    <div className="space-y-6 pb-16">
      <div>
        <p className="font-mono text-xs tracking-[0.28em] text-[#b16dff] uppercase mb-2 flex items-center gap-2">
          <Users className="h-3.5 w-3.5" /> 09 · Community Guild
        </p>
        <h1 className="text-3xl md:text-5xl font-bold">Squads & Placement Diaries</h1>
        <p className="text-sm text-white/65 mt-2">Join accountability squads (<span className="text-[#4aff8a] font-mono">+20 XP</span>) and learn what actually worked.</p>
      </div>

      {/* Squads */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SQUADS.map((sq) => {
          const joined = state.joinedSquads.includes(sq.id);
          return (
            <div key={sq.id} className={`glass-panel rounded-xl p-4 space-y-3 ${joined ? 'border-[#b16dff]' : ''}`}>
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="font-semibold text-sm">{sq.name}</div>
                  <div className="text-xs text-white/60 mt-0.5">{sq.vibe}</div>
                </div>
                <span className="font-mono text-[10px] text-white/50">{sq.members}</span>
              </div>
              <button
                onClick={() => toggleSquad(sq.id)}
                className={`w-full rounded-xl border py-2 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition ${
                  joined
                    ? 'border-[#4aff8a]/40 bg-[#4aff8a]/15 text-[#4aff8a]'
                    : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
                }`}
              >
                {joined && <CheckCircle2 className="h-3.5 w-3.5" />}
                {joined ? 'Joined Squad' : 'Join Squad (+20 XP)'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Weekly Sprint Banner */}
      <div className="glass-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 border-[#ffd479]/30">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#ffd479] uppercase">
            <Flame className="h-3.5 w-3.5" /> This Week’s Build Sprint
          </div>
          <div className="text-lg font-semibold">Ship 1 tiny useful web tool with zero login wall.</div>
        </div>
        <div className="font-mono text-xs text-white/65">
          Active squads: <span className="text-[#4aff8a]">{state.joinedSquads.length}</span>
        </div>
      </div>

      {/* Placement Diaries */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-[#b16dff]">
          <BookMarked className="h-4 w-4" /> Honest Placement Diaries
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {DIARIES.map((d) => (
            <div key={d.role} className="glass-panel rounded-xl p-4 space-y-2">
              <div className="text-[10px] font-mono text-[#4aff8a] uppercase">{d.route}</div>
              <div className="font-semibold text-sm">{d.role}</div>
              <p className="text-xs text-white/75 leading-relaxed">“{d.lesson}”</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuildHub;
