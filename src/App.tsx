import {useCallback, useEffect, useMemo, useState} from 'react';
import {chiptuneAudio} from './audio/chiptuneAudio';
import {ChronicleView} from './components/ChronicleView';
import {EasterEggsView} from './components/EasterEggsView';
import {HighlightsView} from './components/HighlightsView';
import {LegendsView} from './components/LegendsView';
import {TheaterStage} from './components/TheaterStage';
import {EASTER_EGG_CHAPTERS, EASTER_EGGS} from './data/easterEggsData';
import {getSeasonChapter, HIGHLIGHT_SEASON_CHAPTERS, SEASONS_ARCHIVE} from './data/erasAndSeasons';
import {LEGEND_CHAPTERS} from './data/legendsData';
import {ActiveTab, QueueMode, StoryChapter} from './types/chronicle';

const WATCHED_EGGS_KEY = 'bayern_pixel_watched_eggs_v1';

const NAV_ITEMS: {id: ActiveTab; label: string}[] = [
  {id: 'theater', label: '剧场放映'},
  {id: 'highlights', label: '名场面集'},
  {id: 'chronicle', label: '编年全史'},
  {id: 'legends', label: '名宿传记'},
  {id: 'eggs', label: '退役彩蛋'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('theater');
  const [queueMode, setQueueMode] = useState<QueueMode>('highlights');
  const [activeChapter, setActiveChapter] = useState<StoryChapter>(
    () => HIGHLIGHT_SEASON_CHAPTERS.ch_1965_66
  );
  const [shotIndex, setShotIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [watchedEggIds, setWatchedEggIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(WATCHED_EGGS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const queues = useMemo(() => {
    const highlightList = Object.values(HIGHLIGHT_SEASON_CHAPTERS);
    const legendList = Object.values(LEGEND_CHAPTERS);
    const eggList = Object.values(EASTER_EGG_CHAPTERS);
    const allSeasonList = SEASONS_ARCHIVE.map((s) => getSeasonChapter(s));
    return {
      highlights: highlightList,
      legends: legendList,
      eggs: eggList,
      all_seasons: allSeasonList,
    };
  }, []);

  const currentQueue = queues[queueMode];
  const currentQueueIndex = useMemo(() => {
    const idx = currentQueue.findIndex((c) => c.id === activeChapter.id);
    return idx >= 0 ? idx : 0;
  }, [currentQueue, activeChapter.id]);

  const queueLabel = useMemo(() => {
    switch (queueMode) {
      case 'highlights':
        return '关键冠军与名场面连播';
      case 'legends':
        return '18 位名宿传记连播';
      case 'eggs':
        return '退役球星感人彩蛋专场';
      case 'all_seasons':
        return '1965–2026 全 61 季漫游';
    }
  }, [queueMode]);

  const markEggWatched = useCallback((eggId: string) => {
    setWatchedEggIds((prev) => {
      if (prev.includes(eggId)) return prev;
      const next = [...prev, eggId];
      try {
        window.localStorage.setItem(WATCHED_EGGS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  // Unlock Stern des Südens background anthem on first user interaction unless explicitly muted
  useEffect(() => {
    if (audioEnabled || userMuted) return;
    const unlock = () => {
      chiptuneAudio.setEnabled(true);
      setAudioEnabled(true);
    };
    window.addEventListener('pointerdown', unlock, {once: true});
    window.addEventListener('keydown', unlock, {once: true});
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [audioEnabled, userMuted]);

  // Sync audio mood with active shot
  useEffect(() => {
    const currentShot = activeChapter.shots[shotIndex] ?? activeChapter.shots[0];
    if (currentShot) {
      chiptuneAudio.setMood(currentShot.audioMood);
    }
  }, [activeChapter, shotIndex]);

  useEffect(() => {
    return () => {
      chiptuneAudio.dispose();
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      setUserMuted(!next);
      chiptuneAudio.setEnabled(next);
      return next;
    });
  }, []);

  const playSpecificChapter = useCallback(
    (chapter: StoryChapter, nextQueue?: QueueMode) => {
      if (nextQueue) {
        setQueueMode(nextQueue);
      }
      setActiveChapter(chapter);
      setShotIndex(0);
      setIsPlaying(true);
      setActiveTab('theater');
      if (chapter.category === 'easter_egg') {
        const matchedEgg = EASTER_EGGS.find((e) => e.chapterId === chapter.id);
        if (matchedEgg) {
          markEggWatched(matchedEgg.id);
        }
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [markEggWatched]
  );

  const handleOpenEgg = useCallback(
    (eggId: string) => {
      const egg = EASTER_EGGS.find((e) => e.id === eggId);
      if (!egg) return;
      const ch = EASTER_EGG_CHAPTERS[egg.chapterId];
      if (!ch) return;
      markEggWatched(egg.id);
      playSpecificChapter(ch, 'eggs');
    },
    [markEggWatched, playSpecificChapter]
  );

  const handleNextChapter = useCallback(() => {
    const nextIdx = (currentQueueIndex + 1) % currentQueue.length;
    const nextCh = currentQueue[nextIdx];
    setActiveChapter(nextCh);
    setShotIndex(0);
    if (nextCh.category === 'easter_egg') {
      const matched = EASTER_EGGS.find((e) => e.chapterId === nextCh.id);
      if (matched) markEggWatched(matched.id);
    }
  }, [currentQueue, currentQueueIndex, markEggWatched]);

  const handlePrevChapter = useCallback(() => {
    const prevIdx = (currentQueueIndex - 1 + currentQueue.length) % currentQueue.length;
    const prevCh = currentQueue[prevIdx];
    setActiveChapter(prevCh);
    setShotIndex(0);
  }, [currentQueue, currentQueueIndex]);

  const handleNextShot = useCallback(() => {
    if (shotIndex + 1 < activeChapter.shots.length) {
      setShotIndex((s) => s + 1);
    } else {
      handleNextChapter();
    }
  }, [shotIndex, activeChapter.shots.length, handleNextChapter]);

  const handlePrevShot = useCallback(() => {
    if (shotIndex > 0) {
      setShotIndex((s) => s - 1);
    } else {
      const prevIdx = (currentQueueIndex - 1 + currentQueue.length) % currentQueue.length;
      const prevCh = currentQueue[prevIdx];
      setActiveChapter(prevCh);
      setShotIndex(Math.max(0, prevCh.shots.length - 1));
    }
  }, [shotIndex, currentQueue, currentQueueIndex]);

  const handleChangeQueueMode = useCallback(
    (mode: QueueMode) => {
      setQueueMode(mode);
      const list = queues[mode];
      if (list.length > 0) {
        setActiveChapter(list[0]);
        setShotIndex(0);
        setIsPlaying(true);
      }
    },
    [queues]
  );

  const linkedEgg = useMemo(() => {
    if (!activeChapter.linkedEggId) return undefined;
    return EASTER_EGGS.find((e) => e.id === activeChapter.linkedEggId);
  }, [activeChapter.linkedEggId]);

  const handlePrimaryHeaderAction = () => {
    if (activeTab !== 'theater') {
      setActiveTab('theater');
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#13100F] text-[#EFE6D8]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-[#EFE6D8]/10 bg-[#13100F]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-4 py-4 sm:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#theater"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('theater');
            }}
            className="font-editorial text-lg font-semibold tracking-tight text-[#EFE6D8] whitespace-nowrap shrink-0"
          >
            塞贝纳记忆馆
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="主导航"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A69989]"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                    active
                      ? 'border-[#DC052D] text-[#EFE6D8]'
                      : 'border-transparent hover:text-[#EFE6D8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              className="bg-[#DC052D] px-4 py-2 text-xs font-semibold text-[#EFE6D8] hover:bg-[#b80425] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
            >
              {activeTab !== 'theater'
                ? '回到放映厅'
                : isPlaying
                  ? '暂停自动放映'
                  : '开启自动放映'}
            </button>
          </div>
        </div>

        {/* Mobile Nav Row (Visible only below md, single-line horizontal scroll) */}
        <nav
          aria-label="移动端导航"
          className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-[#EFE6D8]/8 px-4 py-2 text-xs text-[#A69989]"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 ${
                  active ? 'font-semibold text-[#EFE6D8] underline decoration-[#DC052D] underline-offset-4' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'theater' && (
          <TheaterStage
            chapter={activeChapter}
            shotIndex={shotIndex}
            isPlaying={isPlaying}
            audioEnabled={audioEnabled}
            queueMode={queueMode}
            queueLabel={queueLabel}
            queueIndex={currentQueueIndex}
            queueTotal={currentQueue.length}
            linkedEgg={linkedEgg}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onToggleAudio={handleToggleAudio}
            onSelectShot={setShotIndex}
            onPrevShot={handlePrevShot}
            onNextShot={handleNextShot}
            onPrevChapter={handlePrevChapter}
            onNextChapter={handleNextChapter}
            onChangeQueueMode={handleChangeQueueMode}
            onOpenEgg={handleOpenEgg}
          />
        )}

        {activeTab === 'highlights' && (
          <HighlightsView onPlayChapter={(ch) => playSpecificChapter(ch, 'highlights')} />
        )}

        {activeTab === 'chronicle' && (
          <ChronicleView onPlayChapter={(ch) => playSpecificChapter(ch, 'all_seasons')} />
        )}

        {activeTab === 'legends' && (
          <LegendsView
            onPlayChapter={(ch) => playSpecificChapter(ch, 'legends')}
            onOpenEgg={handleOpenEgg}
          />
        )}

        {activeTab === 'eggs' && (
          <EasterEggsView
            watchedEggIds={watchedEggIds}
            onPlayChapter={(ch, eggId) => {
              markEggWatched(eggId);
              playSpecificChapter(ch, 'eggs');
            }}
          />
        )}
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#EFE6D8]/10 bg-[#13100F] px-4 py-6 text-xs text-[#A69989] sm:px-8">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <span>塞贝纳记忆馆</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">1965/66 – 2025/26</span>
            <span aria-hidden="true"> · </span>
            <span>仅作静心观赏的历史像素胶片档案</span>
          </div>
          <div className="font-mono tabular-nums text-[#A69989]">
            35 座全国联赛冠军 · 21 座德国杯 · 6 座欧冠冠军
          </div>
        </div>
      </footer>
    </div>
  );
}
