import React, { useState } from 'react';
import { Swords, Heart, Trophy, CheckCircle2 } from 'lucide-react';
import { useZeyloq } from '../../core/store';

interface DsaQ {
  id: string;
  title: string;
  pattern: 'Sliding Window' | 'Binary Search' | 'Trees' | 'DP' | 'Graphs' | 'Two Pointers';
  diff: 'Easy' | 'Medium' | 'Hard';
}

const DSA_QS: DsaQ[] = [
  { id: 'sw-1', title: 'Max Sum Subarray of Size K', pattern: 'Sliding Window', diff: 'Easy' },
  { id: 'sw-2', title: 'Longest Substring Without Repeat', pattern: 'Sliding Window', diff: 'Medium' },
  { id: 'sw-3', title: 'Minimum Window Substring', pattern: 'Sliding Window', diff: 'Hard' },
  { id: 'sw-4', title: 'Permutation in String', pattern: 'Sliding Window', diff: 'Medium' },
  { id: 'tp-1', title: 'Valid Palindrome', pattern: 'Two Pointers', diff: 'Easy' },
  { id: 'tp-2', title: '3Sum', pattern: 'Two Pointers', diff: 'Medium' },
  { id: 'tp-3', title: 'Container With Most Water', pattern: 'Two Pointers', diff: 'Medium' },
  { id: 'tp-4', title: 'Trapping Rain Water', pattern: 'Two Pointers', diff: 'Hard' },
  { id: 'bs-1', title: 'Binary Search Classic', pattern: 'Binary Search', diff: 'Easy' },
  { id: 'bs-2', title: 'Search in Rotated Sorted Array', pattern: 'Binary Search', diff: 'Medium' },
  { id: 'bs-3', title: 'Koko Eating Bananas', pattern: 'Binary Search', diff: 'Medium' },
  { id: 'bs-4', title: 'Median of Two Sorted Arrays', pattern: 'Binary Search', diff: 'Hard' },
  { id: 'tr-1', title: 'Invert Binary Tree', pattern: 'Trees', diff: 'Easy' },
  { id: 'tr-2', title: 'Level Order Traversal (BFS)', pattern: 'Trees', diff: 'Medium' },
  { id: 'tr-3', title: 'Validate Binary Search Tree', pattern: 'Trees', diff: 'Medium' },
  { id: 'tr-4', title: 'Lowest Common Ancestor', pattern: 'Trees', diff: 'Medium' },
  { id: 'gr-1', title: 'Number of Islands', pattern: 'Graphs', diff: 'Medium' },
  { id: 'gr-2', title: 'Course Schedule (Topo Sort)', pattern: 'Graphs', diff: 'Medium' },
  { id: 'gr-3', title: 'Rotting Oranges', pattern: 'Graphs', diff: 'Medium' },
  { id: 'gr-4', title: 'Dijkstra Shortest Path', pattern: 'Graphs', diff: 'Hard' },
  { id: 'dp-1', title: 'Climbing Stairs', pattern: 'DP', diff: 'Easy' },
  { id: 'dp-2', title: 'House Robber', pattern: 'DP', diff: 'Medium' },
  { id: 'dp-3', title: 'Coin Change', pattern: 'DP', diff: 'Medium' },
  { id: 'dp-4', title: 'Longest Common Subsequence', pattern: 'DP', diff: 'Medium' }
];

const QUIZ_QS = [
  { q: 'Which SQL clause filters grouped aggregates?', opts: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], ans: 1 },
  { q: 'Average lookup time in a balanced hash map?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 0 },
  { q: 'TCP vs UDP: which guarantees ordered delivery?', opts: ['UDP', 'TCP', 'Both', 'Neither'], ans: 1 },
  { q: 'Which OS condition is NOT part of deadlock?', opts: ['Mutual Exclusion', 'Hold & Wait', 'Preemption', 'Circular Wait'], ans: 2 },
  { q: 'Which HTTP status code means Unauthorized?', opts: ['400', '401', '403', '404'], ans: 1 },
  { q: 'Normal form eliminating transitive dependency?', opts: ['1NF', '2NF', '3NF', 'BCNF'], ans: 2 },
  { q: 'Stack follows which ordering?', opts: ['FIFO', 'LIFO', 'Random', 'Priority'], ans: 1 },
  { q: 'Which traversal of BST gives sorted order?', opts: ['Preorder', 'Inorder', 'Postorder', 'BFS'], ans: 1 },
  { q: 'Which OOP feature enables runtime polymorphism?', opts: ['Overloading', 'Overriding', 'Encapsulation', 'Templates'], ans: 1 },
  { q: 'Best DS for Dijkstra priority extraction?', opts: ['Stack', 'Min-Heap', 'Queue', 'Array'], ans: 1 },
  { q: 'ACID: what does "I" stand for?', opts: ['Index', 'Isolation', 'Integrity', 'Instance'], ans: 1 },
  { q: 'Default port for HTTPS?', opts: ['80', '22', '443', '8080'], ans: 2 }
];

export const ArenaHub: React.FC = () => {
  const { state, rateDsa, addXp, updateState } = useZeyloq();
  const [pattern, setPattern] = useState<string>('All');
  const [mode, setMode] = useState<'dsa' | 'quiz'>('dsa');
  const [qi, setQi] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const filtered = pattern === 'All' ? DSA_QS : DSA_QS.filter((q) => q.pattern === pattern);

  const answerQuiz = (idx: number) => {
    const correct = idx === QUIZ_QS[qi].ans;
    const nextScore = correct ? score + 1 : score;
    const nextLives = correct ? lives : lives - 1;
    setScore(nextScore);
    setLives(nextLives);
    if (correct) addXp(10);
    if (nextLives <= 0 || qi + 1 >= QUIZ_QS.length) {
      setDone(true);
      if (nextScore > state.quizBestScore) updateState('quizBestScore', nextScore);
      if (nextLives > 0) addXp(25);
    } else {
      setQi(qi + 1);
    }
  };

  const resetQuiz = () => {
    setQi(0);
    setLives(3);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-[#2cf3ff] uppercase mb-2 flex items-center gap-2">
            <Swords className="h-3.5 w-3.5" /> 05 · DSA Arena
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">24 Patterns + Spaced Repetition</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('dsa')}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium ${mode === 'dsa' ? 'border-[#2cf3ff] bg-[#2cf3ff]/20' : 'border-white/15 bg-white/5 text-white/70'}`}
          >
            Pattern DSA ({state.solvedDsa.length}/{DSA_QS.length})
          </button>
          <button
            onClick={() => setMode('quiz')}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium ${mode === 'quiz' ? 'border-[#4aff8a] bg-[#4aff8a]/20 text-[#4aff8a]' : 'border-white/15 bg-white/5 text-white/70'}`}
          >
            12-Q Quiz Battle
          </button>
        </div>
      </div>

      {mode === 'dsa' ? (
        <>
          <div className="flex flex-wrap gap-2">
            {['All', 'Sliding Window', 'Two Pointers', 'Binary Search', 'Trees', 'Graphs', 'DP'].map((p) => (
              <button
                key={p}
                onClick={() => setPattern(p)}
                className={`rounded-full border px-3 py-1 text-xs ${pattern === p ? 'border-[#2cf3ff] bg-[#2cf3ff]/20' : 'border-white/15 bg-white/5 text-white/65'}`}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((q) => {
              const rev = state.dsaReviews[q.id];
              const solved = state.solvedDsa.includes(q.id);
              return (
                <div key={q.id} className="glass-panel rounded-xl p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-mono text-white/50">{q.pattern} · {q.diff}</div>
                      <div className="font-semibold text-sm flex items-center gap-1.5 mt-0.5">
                        {solved && <CheckCircle2 className="h-3.5 w-3.5 text-[#4aff8a]" />}
                        {q.title}
                      </div>
                    </div>
                    {rev && (
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-mono text-[#ffd479]">
                        Due {rev.nextDue}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    {(['hard', 'good', 'easy'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => rateDsa(q.id, lvl)}
                        className="flex-1 rounded-lg border border-white/10 bg-white/5 py-1 text-[11px] capitalize hover:bg-white/15 transition"
                      >
                        {lvl} ({lvl === 'hard' ? '1d' : lvl === 'good' ? '3d' : '7d'})
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="glass-panel rounded-2xl p-6 max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-1 text-[#ff6b81]">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart key={i} className={`h-4 w-4 ${i < lives ? 'fill-current' : 'opacity-25'}`} />
              ))}
            </span>
            <span>Q {qi + 1}/{QUIZ_QS.length}</span>
            <span className="flex items-center gap-1 text-[#ffd479]">
              <Trophy className="h-3.5 w-3.5" /> Best: {state.quizBestScore}/{QUIZ_QS.length}
            </span>
          </div>

          {done ? (
            <div className="text-center py-6 space-y-3">
              <div className="text-3xl font-bold text-[#4aff8a]">Score: {score}/{QUIZ_QS.length}</div>
              <p className="text-sm text-white/65">{lives > 0 ? 'Battle cleared! +25 bonus XP earned.' : 'Out of hearts — review weak CS cards in Prep Bridge.'}</p>
              <button onClick={resetQuiz} className="rounded-full bg-[#2cf3ff] px-5 py-2 text-sm font-semibold text-black">
                Play Again
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">{QUIZ_QS[qi].q}</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {QUIZ_QS[qi].opts.map((opt, idx) => (
                  <button
                    key={opt}
                    onClick={() => answerQuiz(idx)}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm hover:border-[#2cf3ff] hover:bg-[#2cf3ff]/10 transition"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ArenaHub;
