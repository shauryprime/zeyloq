import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Command, Grid, Globe, Sparkles, Search, X } from 'lucide-react';
import { HUBS, type HubId, type SceneMode } from './core/hubs';
import { UI_TEXT } from './core/i18n';
import { useZeyloq } from './core/store';
import { SceneCanvas } from './scene3d/SceneCanvas';

// Each Hub is its OWN lazy-loaded chunk — downloaded on the user's phone ONLY when opened!
const CommandHub = lazy(() => import('./hubs/command/CommandHub'));
const AtlasHub = lazy(() => import('./hubs/atlas/AtlasHub'));
const RoadmapsHub = lazy(() => import('./hubs/roadmaps/RoadmapsHub'));
const StudioHub = lazy(() => import('./hubs/studio/StudioHub'));
const ArenaHub = lazy(() => import('./hubs/arena/ArenaHub'));
const PrepHub = lazy(() => import('./hubs/prep/PrepHub'));
const ResumeHub = lazy(() => import('./hubs/resume/ResumeHub'));
const RadarHub = lazy(() => import('./hubs/radar/RadarHub'));
const GuildHub = lazy(() => import('./hubs/guild/GuildHub'));
const IdentityHub = lazy(() => import('./hubs/identity/IdentityHub'));

export const App: React.FC = () => {
  const { state, updateState } = useZeyloq();
  const [activeHub, setActiveHub] = useState<HubId | 'tunnel'>('command');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQ, setPaletteQ] = useState('');

  const t = UI_TEXT[state.lang];

  const sceneMode: SceneMode =
    activeHub === 'tunnel'
      ? 'tunnel'
      : HUBS.find((h) => h.id === activeHub)?.scene ?? 'hero';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openHub = (id: HubId) => {
    setActiveHub(id);
    setPaletteOpen(false);
    setPaletteQ('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderHub = () => {
    switch (activeHub) {
      case 'command':
        return <CommandHub onOpenHub={openHub} onOpenTunnel={() => setActiveHub('tunnel')} />;
      case 'atlas':
        return <AtlasHub />;
      case 'roadmaps':
        return <RoadmapsHub />;
      case 'studio':
        return <StudioHub />;
      case 'arena':
        return <ArenaHub />;
      case 'prep':
        return <PrepHub />;
      case 'resume':
        return <ResumeHub />;
      case 'radar':
        return <RadarHub />;
      case 'guild':
        return <GuildHub />;
      case 'identity':
        return <IdentityHub />;
      case 'tunnel': {
        const list = catFilter === 'All' ? HUBS : HUBS.filter((h) => h.category === catFilter);
        return (
          <div className="space-y-6 pb-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.28em] text-[#b16dff] uppercase mb-2">
                  All 10 Modular Worlds
                </p>
                <h1 className="text-3xl md:text-5xl font-bold">Zeyloq Glass Tunnel</h1>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Core', 'Build', 'Career', 'Community'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCatFilter(c)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs ${
                      catFilter === c
                        ? 'border-[#b16dff] bg-[#b16dff]/20 text-white'
                        : 'border-white/15 bg-white/5 text-white/65'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((h) => (
                <button
                  key={h.id}
                  onClick={() => openHub(h.id)}
                  className="glass-panel rounded-2xl p-5 text-left transition hover:-translate-y-1 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span style={{ color: h.accent }}>{h.num} · {h.category}</span>
                    <span className="text-white/40">Lazy Chunk</span>
                  </div>
                  <div className="text-xl font-bold">
                    {state.lang === 'hi' ? h.titleHi : h.title}
                  </div>
                  <p className="text-xs text-white/65">
                    {state.lang === 'hi' ? h.taglineHi : h.tagline}
                  </p>
                </button>
              ))}
            </div>
          </div>
        );
      }
    }
  };

  const filteredPalette = HUBS.filter(
    (h) =>
      h.title.toLowerCase().includes(paletteQ.toLowerCase()) ||
      h.tagline.toLowerCase().includes(paletteQ.toLowerCase())
  );

  return (
    <div className="min-h-screen text-white selection:bg-[#4aff8a]/30 selection:text-white">
      {/* Dynamic 11-World Procedural 3D Background */}
      <SceneCanvas mode={sceneMode} quality={state.quality3d} />

      {/* Minimal Glass Header */}
      <header className="no-print sticky top-0 z-30 border-b border-white/10 bg-[#050507]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => openHub('command')}
            className="flex items-center gap-2 font-bold tracking-[0.18em] text-sm"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#4aff8a] shadow-[0_0_12px_#4aff8a]" />
            ZEYLOQ
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveHub('tunnel')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                activeHub === 'tunnel'
                  ? 'border-[#b16dff] bg-[#b16dff]/20 text-white'
                  : 'border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.backToHubs}</span>
            </button>
            <button
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden md:inline font-mono text-[11px]">Ctrl+K</span>
            </button>
            <button
              onClick={() => updateState('lang', state.lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-mono text-white/80 hover:bg-white/10"
            >
              <Globe className="h-3.5 w-3.5" />
              {state.lang.toUpperCase()}
            </button>
            <button
              onClick={() => updateState('quality3d', state.quality3d === 'full' ? 'lite' : 'full')}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-mono text-[#4aff8a] hover:bg-white/10"
            >
              <Sparkles className="h-3 w-3" />
              <span className="hidden sm:inline">{state.quality3d === 'full' ? t.fullMode : t.liteMode}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Hub Chip Bar for quick mobile/desktop switching */}
        <div className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-2.5 scrollbar-none">
          {HUBS.map((h) => (
            <button
              key={h.id}
              onClick={() => openHub(h.id)}
              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-mono transition ${
                activeHub === h.id
                  ? 'border-white/40 bg-white/15 text-white'
                  : 'border-white/10 bg-transparent text-white/55 hover:text-white'
              }`}
            >
              <span style={{ color: h.accent }}>{h.num}</span> {h.title}
            </button>
          ))}
        </div>
      </header>

      {/* Active Lazy-Loaded Hub */}
      <main className="mx-auto max-w-7xl px-4 pt-6">
        <Suspense
          fallback={
            <div className="glass-panel rounded-2xl p-10 text-center text-sm font-mono text-[#4aff8a] animate-pulse">
              {t.loadingHub}
            </div>
          }
        >
          {renderHub()}
        </Suspense>
      </main>

      {/* Ctrl+K Command Palette */}
      {paletteOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm p-4 pt-24">
          <div className="glass-panel w-full max-w-lg rounded-2xl p-4 space-y-3 border-white/25">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
              <Search className="h-4 w-4 text-white/50" />
              <input
                autoFocus
                value={paletteQ}
                onChange={(e) => setPaletteQ(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent text-sm outline-none"
              />
              <button onClick={() => setPaletteOpen(false)} className="text-white/50 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-1">
              {filteredPalette.map((h) => (
                <button
                  key={h.id}
                  onClick={() => openHub(h.id)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-white/10 transition"
                >
                  <span>
                    <span className="font-mono text-xs mr-2" style={{ color: h.accent }}>{h.num}</span>
                    {h.title}
                  </span>
                  <span className="text-xs text-white/45 truncate max-w-[55%]">{h.tagline}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
