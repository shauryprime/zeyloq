import React, { useState } from 'react';
import { BookOpen, Layers, MessageSquare, Zap } from 'lucide-react';

const DUAL_CARDS = [
  { tag: 'OS', q: 'Deadlock & Coffman Conditions', exam: 'Write the 4 necessary conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) + RAG diagram and Banker’s Algorithm steps.', interview: 'How does Linux/DB actually prevent deadlocks? Lock ordering, timeouts, and wait-die/wound-wait schemes.' },
  { tag: 'OS', q: 'Process vs Thread & Context Switch', exam: 'Comparison table covering memory space, IPC overhead, PCB vs TCB, and scheduling speed.', interview: 'Why do Node/Go scale I/O without spawning 100k OS threads? Explain event loop / goroutines briefly.' },
  { tag: 'DBMS', q: 'Normalization (1NF → 3NF / BCNF)', exam: 'Functional dependency definitions, partial vs transitive dependency removal, and step-by-step table decomposition.', interview: 'When do real teams intentionally denormalize? Read-heavy dashboards, caching summaries, and avoiding expensive joins.' },
  { tag: 'DBMS', q: 'ACID Properties & Isolation Levels', exam: 'Define Atomicity, Consistency, Isolation, Durability with banking transfer example and dirty/phantom read table.', interview: 'Which isolation level is default in PostgreSQL vs MySQL InnoDB? How do MVCC snapshots avoid read locks?' },
  { tag: 'CN', q: 'TCP 3-Way Handshake & Congestion', exam: 'SYN, SYN-ACK, ACK sequence numbers, state diagram, plus Slow Start & AIMD graph.', interview: 'What actually happens from typing a URL to first pixel? DNS, TCP/TLS, HTTP request, CDN caching.' },
  { tag: 'CN', q: 'HTTP/1.1 vs HTTP/2 vs HTTP/3', exam: 'Compare multiplexing, header compression (HPACK), head-of-line blocking, and underlying transport protocol.', interview: 'Why did HTTP/3 move to QUIC over UDP? Faster mobile handoffs & eliminating TCP packet-loss stalls.' },
  { tag: 'OOP', q: 'Polymorphism & Abstract vs Interface', exam: 'Compile-time (overloading) vs runtime (overriding) with code examples and UML hierarchy.', interview: 'Explain SOLID Dependency Inversion with a real PaymentGateway interface swapped during unit testing.' },
  { tag: 'OOP', q: 'Encapsulation & Memory (Stack vs Heap)', exam: 'Access modifiers table (private/protected/public) and object lifecycle diagram.', interview: 'How do memory leaks still happen in garbage-collected languages like Java/JS? Unremoved listeners & static caches.' }
];

const APTITUDE = [
  { q: 'A train 150m long passes a pole in 15s. Speed in km/h?', opts: ['36 km/h', '40 km/h', '45 km/h', '54 km/h'], ans: 0 },
  { q: 'If 6 devs finish a sprint in 12 days, how many days for 9 devs?', opts: ['6', '8', '9', '10'], ans: 1 },
  { q: 'Simple interest on ₹5,000 at 8% for 3 years?', opts: ['₹1,000', '₹1,200', '₹1,400', '₹1,500'], ans: 1 },
  { q: 'Find next number: 2, 6, 12, 20, 30, ?', opts: ['40', '42', '44', '48'], ans: 1 }
];

const SD_BLOCKS = [
  { name: 'Load Balancer', desc: 'Spreads traffic across healthy app nodes (Round-Robin / Least Connections).' },
  { name: 'Redis Cache', desc: 'Sub-millisecond reads for hot keys; pair with TTL & cache-aside invalidation.' },
  { name: 'Message Queue', desc: 'Decouples slow jobs (emails, PDF gen, video encoding) via Kafka/SQS/BullMQ.' },
  { name: 'DB Read Replicas', desc: 'Offloads heavy SELECT analytics queries away from the primary write node.' },
  { name: 'CDN Edge Cache', desc: 'Serves static JS/images close to Indian/global users to slash latency.' },
  { name: 'Rate Limiter', desc: 'Protects APIs from spam/DDoS using Token Bucket or Sliding Window counters.' }
];

const HR_VAULT = [
  { title: 'Tell me about yourself', star: 'Present (B.Tech CSE, key stack) → Past (1 shipped project with metric) → Future (why this exact role & team).' },
  { title: 'A bug or failure you faced', star: 'Situation (deadline/prod bug) → Task (diagnose fast) → Action (logs + fix + regression test) → Result (uptime saved).' },
  { title: 'Why should we hire you?', star: 'Match 2 skills from JD + prove ownership with a live GitHub/deployed link instead of generic adjectives.' }
];

export const PrepHub: React.FC = () => {
  const [tab, setTab] = useState<'dual' | 'apt' | 'sd' | 'hr'>('dual');
  const [mode, setMode] = useState<'exam' | 'interview'>('interview');
  const [picked, setPicked] = useState<Record<number, number>>({});

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#b16dff] uppercase mb-2 flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5" /> 06 · Prep Bridge
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">Exam → Interview Bridge</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { k: 'dual', label: 'Core CS (8)' },
            { k: 'apt', label: 'Aptitude Lab' },
            { k: 'sd', label: 'System Design' },
            { k: 'hr', label: 'HR STAR Vault' }
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as typeof tab)}
              className={`rounded-full border px-3.5 py-1.5 text-xs ${tab === t.k ? 'border-[#b16dff] bg-[#b16dff]/20 text-white' : 'border-white/15 bg-white/5 text-white/65'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'dual' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setMode('exam')}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium ${mode === 'exam' ? 'border-[#ffd479] bg-[#ffd479]/20 text-[#ffd479]' : 'border-white/15 bg-white/5 text-white/65'}`}
            >
              University Exam Mode
            </button>
            <button
              onClick={() => setMode('interview')}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium ${mode === 'interview' ? 'border-[#4aff8a] bg-[#4aff8a]/20 text-[#4aff8a]' : 'border-white/15 bg-white/5 text-white/65'}`}
            >
              Product Interview Mode
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {DUAL_CARDS.map((c) => (
              <div key={c.q} className="glass-panel rounded-xl p-4 space-y-2">
                <div className="text-[10px] font-mono uppercase text-[#b16dff]">{c.tag}</div>
                <div className="font-semibold text-sm">{c.q}</div>
                <p className="text-xs text-white/75 leading-relaxed">{mode === 'exam' ? c.exam : c.interview}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'apt' && (
        <div className="grid gap-3 md:grid-cols-2">
          {APTITUDE.map((item, qi) => (
            <div key={item.q} className="glass-panel rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#2cf3ff]">
                <Zap className="h-3.5 w-3.5" /> Quant / Logic #{qi + 1}
              </div>
              <p className="text-sm font-medium">{item.q}</p>
              <div className="grid grid-cols-2 gap-2">
                {item.opts.map((o, oi) => {
                  const chosen = picked[qi] === oi;
                  const right = oi === item.ans;
                  return (
                    <button
                      key={o}
                      onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
                      className={`rounded-lg border px-3 py-1.5 text-xs transition ${
                        picked[qi] !== undefined && right
                          ? 'border-[#4aff8a] bg-[#4aff8a]/15 text-[#4aff8a]'
                          : chosen && !right
                          ? 'border-[#ff6b81] bg-[#ff6b81]/15 text-[#ff6b81]'
                          : 'border-white/15 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'sd' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SD_BLOCKS.map((b) => (
            <div key={b.name} className="glass-panel rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#2cf3ff]">
                <Layers className="h-4 w-4" /> {b.name}
              </div>
              <p className="text-xs text-white/70">{b.desc}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'hr' && (
        <div className="grid gap-3 md:grid-cols-3">
          {HR_VAULT.map((h) => (
            <div key={h.title} className="glass-panel rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#ffd479]">
                <MessageSquare className="h-4 w-4" /> {h.title}
              </div>
              <p className="text-xs text-white/75 leading-relaxed">{h.star}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrepHub;
