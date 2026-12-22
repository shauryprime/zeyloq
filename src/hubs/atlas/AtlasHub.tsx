import React, { useState } from 'react';
import { Compass, Check, Sparkles } from 'lucide-react';

interface RoleItem {
  id: string;
  name: string;
  domain: 'Engineering' | 'Data & AI' | 'Infra & Sec' | 'Product & Design';
  fresher: string;
  mid3y: string;
  skills: string[];
  companies: string[];
  difficulty: 'Moderate' | 'High' | 'Very High';
  fitKey: 'build' | 'data' | 'infra' | 'design';
}

const ROLES: RoleItem[] = [
  { id: 'r1', name: 'Full-Stack Developer', domain: 'Engineering', fresher: '₹4.5–10 LPA', mid3y: '₹12–24 LPA', skills: ['React', 'Node/Express', 'PostgreSQL', 'REST'], companies: ['Zoho', 'Razorpay', 'Swiggy'], difficulty: 'Moderate', fitKey: 'build' },
  { id: 'r2', name: 'Backend Engineer', domain: 'Engineering', fresher: '₹6–14 LPA', mid3y: '₹16–32 LPA', skills: ['Java/Go/Node', 'SQL', 'Redis', 'Docker'], companies: ['Flipkart', 'Meesho', 'PhonePe'], difficulty: 'High', fitKey: 'build' },
  { id: 'r3', name: 'Frontend Engineer', domain: 'Engineering', fresher: '₹4–9 LPA', mid3y: '₹11–22 LPA', skills: ['TypeScript', 'React', 'CSS', 'Perf'], companies: ['BrowserStack', 'CRED', 'Atlassian'], difficulty: 'Moderate', fitKey: 'design' },
  { id: 'r4', name: 'Mobile App Developer', domain: 'Engineering', fresher: '₹4.5–10 LPA', mid3y: '₹12–25 LPA', skills: ['Flutter/Kotlin', 'APIs', 'State'], companies: ['Paytm', 'Dream11', 'Zomato'], difficulty: 'Moderate', fitKey: 'build' },
  { id: 'r5', name: 'Embedded / IoT Eng.', domain: 'Engineering', fresher: '₹4–8 LPA', mid3y: '₹10–18 LPA', skills: ['C/C++', 'RTOS', 'SPI/I2C'], companies: ['Qualcomm', 'Bosch', 'KPIT'], difficulty: 'High', fitKey: 'infra' },
  { id: 'r6', name: 'Data Analyst', domain: 'Data & AI', fresher: '₹4–8 LPA', mid3y: '₹9–16 LPA', skills: ['SQL', 'Excel', 'Power BI', 'Python'], companies: ['Deloitte', 'Fractal', 'MuSigma'], difficulty: 'Moderate', fitKey: 'data' },
  { id: 'r7', name: 'Data Engineer', domain: 'Data & AI', fresher: '₹6–12 LPA', mid3y: '₹15–28 LPA', skills: ['SQL', 'PySpark', 'Airflow', 'Cloud'], companies: ['Amazon', 'Uber', 'Target'], difficulty: 'High', fitKey: 'data' },
  { id: 'r8', name: 'ML Engineer', domain: 'Data & AI', fresher: '₹7–16 LPA', mid3y: '₹18–38 LPA', skills: ['Python', 'PyTorch', 'MLOps', 'Math'], companies: ['Google', 'Sarvam AI', 'Krutrim'], difficulty: 'Very High', fitKey: 'data' },
  { id: 'r9', name: 'GenAI / LLM Engineer', domain: 'Data & AI', fresher: '₹6–15 LPA', mid3y: '₹18–36 LPA', skills: ['RAG', 'Evals', 'Python', 'APIs'], companies: ['Postman', 'Freshworks', 'Startups'], difficulty: 'High', fitKey: 'data' },
  { id: 'r10', name: 'BI Developer', domain: 'Data & AI', fresher: '₹4–7.5 LPA', mid3y: '₹9–15 LPA', skills: ['Tableau', 'SQL', 'DAX'], companies: ['TCS', 'EY', 'Accenture'], difficulty: 'Moderate', fitKey: 'data' },
  { id: 'r11', name: 'Cloud Engineer', domain: 'Infra & Sec', fresher: '₹5–10 LPA', mid3y: '₹14–26 LPA', skills: ['AWS/GCP', 'Linux', 'Terraform'], companies: ['Infosys', 'Wipro', 'Nutanix'], difficulty: 'Moderate', fitKey: 'infra' },
  { id: 'r12', name: 'DevOps / SRE', domain: 'Infra & Sec', fresher: '₹6–12 LPA', mid3y: '₹15–30 LPA', skills: ['Docker', 'K8s', 'CI/CD', 'Linux'], companies: ['Hotstar', 'Zerodha', 'RedHat'], difficulty: 'High', fitKey: 'infra' },
  { id: 'r13', name: 'SOC / Cyber Analyst', domain: 'Infra & Sec', fresher: '₹4–9 LPA', mid3y: '₹11–22 LPA', skills: ['Networking', 'SIEM', 'OWASP'], companies: ['Palo Alto', 'QuickHeal', 'KPMG'], difficulty: 'Moderate', fitKey: 'infra' },
  { id: 'r14', name: 'Penetration Tester', domain: 'Infra & Sec', fresher: '₹5–11 LPA', mid3y: '₹14–28 LPA', skills: ['Burp', 'Linux', 'CTF', 'Web Sec'], companies: ['CloudSEK', 'Synack', 'PwC'], difficulty: 'High', fitKey: 'infra' },
  { id: 'r15', name: 'QA Automation Eng.', domain: 'Engineering', fresher: '₹4–8 LPA', mid3y: '₹10–18 LPA', skills: ['Playwright', 'Selenium', 'APIs'], companies: ['Cognizant', 'MakeMyTrip', 'Cimpress'], difficulty: 'Moderate', fitKey: 'build' },
  { id: 'r16', name: 'Database Admin (DBA)', domain: 'Infra & Sec', fresher: '₹4–8.5 LPA', mid3y: '₹10–20 LPA', skills: ['PostgreSQL', 'Indexing', 'Backups'], companies: ['Oracle', 'IBM', 'HDFC Tech'], difficulty: 'Moderate', fitKey: 'infra' },
  { id: 'r17', name: 'UI/UX Designer', domain: 'Product & Design', fresher: '₹4–9 LPA', mid3y: '₹11–22 LPA', skills: ['Figma', 'Research', 'Prototyping'], companies: ['Zomato', 'Ather', 'Lollypop'], difficulty: 'Moderate', fitKey: 'design' },
  { id: 'r18', name: 'Associate Product Mgr', domain: 'Product & Design', fresher: '₹7–15 LPA', mid3y: '₹18–34 LPA', skills: ['SQL', 'Metrics', 'PRDs', 'UX'], companies: ['Flipkart', 'Groww', 'Meesho'], difficulty: 'High', fitKey: 'design' },
  { id: 'r19', name: 'Solutions Architect', domain: 'Infra & Sec', fresher: '₹6–12 LPA', mid3y: '₹18–32 LPA', skills: ['System Design', 'Cloud', 'Sales'], companies: ['AWS', 'Microsoft', 'Snowflake'], difficulty: 'High', fitKey: 'infra' },
  { id: 'r20', name: 'Game / Graphics Dev', domain: 'Product & Design', fresher: '₹4–9 LPA', mid3y: '₹11–24 LPA', skills: ['Unity/C#', 'Three.js', 'Shaders'], companies: ['Ubisoft IN', 'Zynga', 'Nazara'], difficulty: 'High', fitKey: 'design' }
];

export const AtlasHub: React.FC = () => {
  const [domain, setDomain] = useState<string>('All');
  const [selected, setSelected] = useState<string[]>(['r1', 'r2']);
  const [quizAns, setQuizAns] = useState<string | null>(null);

  const filtered = domain === 'All' ? ROLES : ROLES.filter((r) => r.domain === domain);
  const toggleCompare = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const compareRoles = ROLES.filter((r) => selected.includes(r.id));
  const quizRec = quizAns ? ROLES.filter((r) => r.fitKey === quizAns).slice(0, 3) : [];

  return (
    <div className="space-y-6 pb-16">
      <div>
        <p className="font-mono text-xs tracking-[0.28em] text-[#b16dff] uppercase mb-2 flex items-center gap-2">
          <Compass className="h-3.5 w-3.5" /> 02 · Role Atlas
        </p>
        <h1 className="text-3xl md:text-5xl font-bold">20 Tech Roles. Honest India Bands.</h1>
        <p className="text-sm text-white/65 mt-2">Select up to 3 roles to compare side-by-side or take the 60-second Fit Quiz.</p>
      </div>

      {/* Role Fit Quiz */}
      <div className="glass-panel rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#b16dff]">
          <Sparkles className="h-4 w-4" /> Quick Role Fit Quiz
        </div>
        <p className="text-sm text-white/80">What excites you most when building tech?</p>
        <div className="flex flex-wrap gap-2">
          {[
            { k: 'build', label: 'Shipping apps & APIs' },
            { k: 'data', label: 'Patterns, SQL & AI models' },
            { k: 'infra', label: 'Cloud, Linux & Security' },
            { k: 'design', label: 'Visual UI, UX & Product' }
          ].map((o) => (
            <button
              key={o.k}
              onClick={() => setQuizAns(o.k)}
              className={`rounded-full border px-4 py-1.5 text-xs transition ${
                quizAns === o.k
                  ? 'border-[#b16dff] bg-[#b16dff]/20 text-white'
                  : 'border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        {quizRec.length > 0 && (
          <div className="pt-2 text-xs text-[#4aff8a]">
            Best matches: {quizRec.map((r) => r.name).join(' · ')}
          </div>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Engineering', 'Data & AI', 'Infra & Sec', 'Product & Design'].map((d) => (
          <button
            key={d}
            onClick={() => setDomain(d)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition ${
              domain === d
                ? 'border-[#b16dff] bg-[#b16dff]/20 text-white'
                : 'border-white/15 bg-white/5 text-white/65 hover:bg-white/10'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Role Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((r) => {
          const isSel = selected.includes(r.id);
          return (
            <button
              key={r.id}
              onClick={() => toggleCompare(r.id)}
              className={`glass-panel rounded-xl p-4 text-left transition ${
                isSel ? 'border-[#b16dff] bg-[#b16dff]/10' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/50">{r.domain}</div>
                  <div className="font-semibold text-sm mt-0.5">{r.name}</div>
                </div>
                {isSel && <Check className="h-4 w-4 text-[#b16dff] shrink-0" />}
              </div>
              <div className="mt-3 text-xs text-[#4aff8a] font-mono">Fresher: {r.fresher}</div>
              <div className="text-xs text-white/60 font-mono">3-Yr: {r.mid3y}</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {r.skills.map((s) => (
                  <span key={s} className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/80">{s}</span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Compare Matrix */}
      {compareRoles.length > 0 && (
        <div className="glass-panel rounded-2xl p-5 overflow-x-auto">
          <h2 className="text-sm font-mono uppercase tracking-wider text-[#b16dff] mb-3">
            Compare Matrix ({compareRoles.length}/3)
          </h2>
          <table className="w-full text-left text-xs min-w-[480px]">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="py-2 pr-3">Metric</th>
                {compareRoles.map((r) => (
                  <th key={r.id} className="py-2 px-3 text-white font-semibold">{r.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <td className="py-2 pr-3 text-white/50">Fresher Band</td>
                {compareRoles.map((r) => <td key={r.id} className="py-2 px-3 font-mono text-[#4aff8a]">{r.fresher}</td>)}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white/50">3-Year Band</td>
                {compareRoles.map((r) => <td key={r.id} className="py-2 px-3 font-mono">{r.mid3y}</td>)}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white/50">Hiring Examples</td>
                {compareRoles.map((r) => <td key={r.id} className="py-2 px-3 text-white/80">{r.companies.join(', ')}</td>)}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-white/50">Entry Bar</td>
                {compareRoles.map((r) => <td key={r.id} className="py-2 px-3">{r.difficulty}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AtlasHub;
