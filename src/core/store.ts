import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Lang } from './i18n';

export type KanbanStage = 'saved' | 'applied' | 'oa' | 'interview' | 'offer';

export interface KanbanItem {
  id: string;
  title: string;
  company: string;
  type: 'Internship' | 'Full-Time' | 'Hackathon' | 'Update';
  stage: KanbanStage;
  url?: string;
}

export interface ZeyloqState {
  xp: number;
  streak: number;
  examMode: boolean;
  year: string;
  goal: string;
  dailyHours: number;
  completedNodes: string[];
  solvedDsa: string[];
  dsaReviews: Record<string, { level: 'hard' | 'good' | 'easy'; nextDue: string }>;
  joinedSquads: string[];
  kanban: KanbanItem[];
  roadmapNotes: Record<string, string>;
  studioSubmissions: { id: string; blueprintId: string; url: string; date: string }[];
  microDone: [boolean, boolean, boolean];
  quizBestScore: number;
  lang: Lang;
  quality3d: 'full' | 'lite';
}

const DEFAULT_STATE: ZeyloqState = {
  xp: 120,
  streak: 4,
  examMode: false,
  year: '2nd Year',
  goal: 'Full-Stack / SDE',
  dailyHours: 2,
  completedNodes: ['fs-1-1', 'fs-1-2'],
  solvedDsa: ['sw-1'],
  dsaReviews: {},
  joinedSquads: ['sq-1'],
  kanban: [
    { id: 'rad-1', title: 'SDE Intern (Summer)', company: 'Razorpay', type: 'Internship', stage: 'saved' },
    { id: 'rad-2', title: 'Smart India Hackathon', company: 'MoE India', type: 'Hackathon', stage: 'applied' },
    { id: 'rad-3', title: 'Associate Engineer', company: 'Zoho', type: 'Full-Time', stage: 'oa' }
  ],
  roadmapNotes: {},
  studioSubmissions: [],
  microDone: [true, false, false],
  quizBestScore: 0,
  lang: 'en',
  quality3d: 'full'
};

const STORAGE_KEY = 'zeyloq_os_state_v1';

interface ZeyloqContextValue {
  state: ZeyloqState;
  addXp: (amount: number) => void;
  updateState: <K extends keyof ZeyloqState>(key: K, value: ZeyloqState[K]) => void;
  toggleNode: (nodeId: string) => void;
  toggleDsa: (qId: string) => void;
  rateDsa: (qId: string, level: 'hard' | 'good' | 'easy') => void;
  toggleSquad: (squadId: string) => void;
  addOrMoveKanban: (item: Omit<KanbanItem, 'stage'> & { stage?: KanbanStage }) => void;
  removeKanban: (id: string) => void;
  setRoadmapNote: (trackId: string, text: string) => void;
  addStudioSubmission: (blueprintId: string, url: string) => void;
  toggleMicro: (index: 0 | 1 | 2) => void;
  resetDemo: () => void;
}

const ZeyloqContext = createContext<ZeyloqContextValue | null>(null);

export const ZeyloqProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ZeyloqState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ZeyloqState>;
        return { ...DEFAULT_STATE, ...parsed };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const value = useMemo<ZeyloqContextValue>(
    () => ({
      state,
      addXp: (amount) =>
        setState((prev) => ({ ...prev, xp: Math.max(0, prev.xp + amount) })),
      updateState: (key, val) =>
        setState((prev) => ({ ...prev, [key]: val })),
      toggleNode: (nodeId) =>
        setState((prev) => {
          const exists = prev.completedNodes.includes(nodeId);
          return {
            ...prev,
            completedNodes: exists
              ? prev.completedNodes.filter((n) => n !== nodeId)
              : [...prev.completedNodes, nodeId],
            xp: Math.max(0, prev.xp + (exists ? -25 : 25))
          };
        }),
      toggleDsa: (qId) =>
        setState((prev) => {
          const exists = prev.solvedDsa.includes(qId);
          return {
            ...prev,
            solvedDsa: exists
              ? prev.solvedDsa.filter((q) => q !== qId)
              : [...prev.solvedDsa, qId],
            xp: Math.max(0, prev.xp + (exists ? -30 : 30))
          };
        }),
      rateDsa: (qId, level) => {
        const days = level === 'hard' ? 1 : level === 'good' ? 3 : 7;
        const due = new Date(Date.now() + days * 86400000).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short'
        });
        setState((prev) => ({
          ...prev,
          dsaReviews: { ...prev.dsaReviews, [qId]: { level, nextDue: due } },
          solvedDsa: prev.solvedDsa.includes(qId) ? prev.solvedDsa : [...prev.solvedDsa, qId],
          xp: prev.xp + (prev.solvedDsa.includes(qId) ? 5 : 30)
        }));
      },
      toggleSquad: (squadId) =>
        setState((prev) => {
          const exists = prev.joinedSquads.includes(squadId);
          return {
            ...prev,
            joinedSquads: exists
              ? prev.joinedSquads.filter((s) => s !== squadId)
              : [...prev.joinedSquads, squadId],
            xp: Math.max(0, prev.xp + (exists ? -20 : 20))
          };
        }),
      addOrMoveKanban: (item) =>
        setState((prev) => {
          const idx = prev.kanban.findIndex((k) => k.id === item.id);
          if (idx >= 0) {
            const copy = [...prev.kanban];
            copy[idx] = { ...copy[idx], stage: item.stage ?? copy[idx].stage };
            return { ...prev, kanban: copy };
          }
          return {
            ...prev,
            kanban: [{ ...item, stage: item.stage ?? 'saved' }, ...prev.kanban],
            xp: prev.xp + 10
          };
        }),
      removeKanban: (id) =>
        setState((prev) => ({
          ...prev,
          kanban: prev.kanban.filter((k) => k.id !== id)
        })),
      setRoadmapNote: (trackId, text) =>
        setState((prev) => ({
          ...prev,
          roadmapNotes: { ...prev.roadmapNotes, [trackId]: text }
        })),
      addStudioSubmission: (blueprintId, url) =>
        setState((prev) => ({
          ...prev,
          studioSubmissions: [
            {
              id: `sub-${Date.now()}`,
              blueprintId,
              url,
              date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
            },
            ...prev.studioSubmissions
          ],
          xp: prev.xp + 40
        })),
      toggleMicro: (index) =>
        setState((prev) => {
          const next = [...prev.microDone] as [boolean, boolean, boolean];
          next[index] = !next[index];
          return {
            ...prev,
            microDone: next,
            xp: Math.max(0, prev.xp + (next[index] ? 15 : -15))
          };
        }),
      resetDemo: () => setState(DEFAULT_STATE)
    }),
    [state]
  );

  return <ZeyloqContext.Provider value={value}>{children}</ZeyloqContext.Provider>;
};

export const useZeyloq = () => {
  const ctx = useContext(ZeyloqContext);
  if (!ctx) throw new Error('useZeyloq must be used inside ZeyloqProvider');
  return ctx;
};
