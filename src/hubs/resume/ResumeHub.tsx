import React, { useMemo, useState } from 'react';
import { FileText, Printer, Save, Sparkles, Copy } from 'lucide-react';

interface ResumeData {
  name: string;
  headline: string;
  email: string;
  skills: string;
  bullets: string;
  jd: string;
}

const WEAK_VERBS = ['helped', 'worked on', 'responsible for', 'did', 'made', 'assisted'];
const VER_KEY = 'zeyloq_resume_versions_v1';

export const ResumeHub: React.FC = () => {
  const [data, setData] = useState<ResumeData>({
    name: 'Shaury Srivastava',
    headline: 'B.Tech CSE · Full-Stack & Systems Builder',
    email: 'shaurysrivastava78@gmail.com',
    skills: 'React, TypeScript, Node.js, PostgreSQL, Supabase, Python, Git, Docker',
    bullets:
      'Built a modular 3D career platform using React, TypeScript, and Vite with lazy-loaded hubs.\nDesigned REST APIs and PostgreSQL schemas reducing dashboard load time by 42%.\nAutomated daily checks and shipped responsive dark/light interfaces for mobile users.',
    jd: 'Looking for a Software Engineer Intern skilled in React, TypeScript, SQL, REST APIs, Git, and Docker.'
  });
  const [versions, setVersions] = useState<{ label: string; data: ResumeData }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(VER_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [outMsg, setOutMsg] = useState('');
  const [targetCompany, setTargetCompany] = useState('Razorpay');

  const analysis = useMemo(() => {
    const resumeText = `${data.skills} ${data.bullets}`.toLowerCase();
    const jdWords = Array.from(
      new Set(
        data.jd
          .toLowerCase()
          .replace(/[^a-z0-9+#.\s]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !['the', 'and', 'for', 'with', 'looking', 'intern', 'skilled'].includes(w))
      )
    );
    const matched = jdWords.filter((w) => resumeText.includes(w));
    const missing = jdWords.filter((w) => !resumeText.includes(w));
    const pct = jdWords.length ? Math.round((matched.length / jdWords.length) * 100) : 0;
    const weakFound = WEAK_VERBS.filter((v) => data.bullets.toLowerCase().includes(v));
    return { pct, matched, missing, weakFound };
  }, [data]);

  const saveVersion = () => {
    const label = `${data.headline.slice(0, 18)} (${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })})`;
    const next = [{ label, data }, ...versions].slice(0, 5);
    setVersions(next);
    localStorage.setItem(VER_KEY, JSON.stringify(next));
  };

  const coldDm = `Hi! I'm ${data.name}, a ${data.headline}. I recently shipped a lazy-loaded React + TypeScript app matching ${analysis.pct}% of ${targetCompany}'s stack (${analysis.matched.slice(0, 4).join(', ')}). Would love to share a quick demo if your team has an opening!`;

  return (
    <div className="space-y-6 pb-16">
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#ffd479] uppercase mb-2 flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" /> 07 · Resume & ATS
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">Live A4 PDF + JD Match</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={saveVersion}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs hover:bg-white/10"
          >
            <Save className="h-3.5 w-3.5" /> Save Version
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd479] px-4 py-2 text-xs font-semibold text-black hover:brightness-110"
          >
            <Printer className="h-3.5 w-3.5" /> Print / PDF
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Editor */}
        <div className="no-print glass-panel rounded-2xl p-5 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="Full Name"
              className="rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none"
            />
            <input
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              placeholder="Email"
              className="rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none"
            />
          </div>
          <input
            value={data.headline}
            onChange={(e) => setData({ ...data, headline: e.target.value })}
            placeholder="Degree & Target Headline"
            className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none"
          />
          <input
            value={data.skills}
            onChange={(e) => setData({ ...data, skills: e.target.value })}
            placeholder="Comma-separated skills"
            className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none"
          />
          <textarea
            rows={4}
            value={data.bullets}
            onChange={(e) => setData({ ...data, bullets: e.target.value })}
            placeholder="Impact bullets (one per line)"
            className="w-full rounded-xl border border-white/15 bg-black/50 p-3 text-xs outline-none"
          />
          <textarea
            rows={2}
            value={data.jd}
            onChange={(e) => setData({ ...data, jd: e.target.value })}
            placeholder="Paste target Job Description for ATS Match %"
            className="w-full rounded-xl border border-white/15 bg-black/50 p-3 text-xs outline-none"
          />

          <div className="rounded-xl border border-white/10 bg-white/5 p-3 space-y-1.5 text-xs">
            <div className="flex justify-between font-mono">
              <span className="text-[#ffd479]">ATS Keyword Match</span>
              <span className="text-[#4aff8a]">{analysis.pct}%</span>
            </div>
            {analysis.missing.length > 0 && (
              <div className="text-white/60">Missing: {analysis.missing.slice(0, 6).join(', ')}</div>
            )}
            <div className={analysis.weakFound.length ? 'text-[#ff6b81]' : 'text-[#4aff8a]'}>
              {analysis.weakFound.length
                ? `Weak verbs detected: ${analysis.weakFound.join(', ')}`
                : 'Strong action verbs detected'}
            </div>
          </div>

          {/* Cold DM / Cover Note Generator */}
          <div className="rounded-xl border border-[#2cf3ff]/25 bg-[#2cf3ff]/5 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-mono text-[#2cf3ff]">
                <Sparkles className="h-3.5 w-3.5" /> Cold DM Generator
              </span>
              <input
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                className="w-28 rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-xs outline-none"
              />
            </div>
            <p className="text-xs text-white/80">{coldDm}</p>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(coldDm);
                setOutMsg('Copied!');
                setTimeout(() => setOutMsg(''), 1500);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#4aff8a]"
            >
              <Copy className="h-3 w-3" /> {outMsg || 'Copy Cold DM'}
            </button>
          </div>

          {versions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {versions.map((v) => (
                <button
                  key={v.label}
                  onClick={() => setData(v.data)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] text-white/75 hover:bg-white/15"
                >
                  Load: {v.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean White A4 Preview */}
        <div className="print-area rounded-2xl bg-white p-6 md:p-8 text-neutral-900 shadow-2xl space-y-4">
          <div className="border-b border-neutral-300 pb-3">
            <h2 className="text-2xl font-bold tracking-tight">{data.name}</h2>
            <p className="text-xs font-medium text-neutral-700 mt-0.5">{data.headline}</p>
            <p className="text-xs text-neutral-500 mt-0.5">{data.email}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1">Technical Skills</h3>
            <p className="text-xs leading-relaxed text-neutral-700">{data.skills}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1.5">Key Projects & Impact</h3>
            <ul className="list-disc pl-4 space-y-1.5 text-xs leading-relaxed text-neutral-800">
              {data.bullets
                .split('\n')
                .map((b) => b.trim())
                .filter(Boolean)
                .map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeHub;
