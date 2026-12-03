import {useEffect, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {NATIVE_H, NATIVE_W, renderPixelScene} from '../engine/pixelRenderer';
import {EasterEggVignette, QueueMode, StoryChapter} from '../types/chronicle';

interface TheaterStageProps {
  chapter: StoryChapter;
  shotIndex: number;
  isPlaying: boolean;
  audioEnabled: boolean;
  queueMode: QueueMode;
  queueLabel: string;
  queueIndex: number;
  queueTotal: number;
  linkedEgg?: EasterEggVignette;
  onTogglePlay: () => void;
  onToggleAudio: () => void;
  onSelectShot: (idx: number) => void;
  onPrevShot: () => void;
  onNextShot: () => void;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  onChangeQueueMode: (mode: QueueMode) => void;
  onOpenEgg: (eggId: string) => void;
}

const QUEUE_OPTIONS: {mode: QueueMode; label: string}[] = [
  {mode: 'highlights', label: '名场面连播'},
  {mode: 'legends', label: '名宿故事集'},
  {mode: 'eggs', label: '退役彩蛋专场'},
  {mode: 'all_seasons', label: '61 季编年漫游'},
];

export function TheaterStage({
  chapter,
  shotIndex,
  isPlaying,
  audioEnabled,
  queueMode,
  queueLabel,
  queueIndex,
  queueTotal,
  linkedEgg,
  onTogglePlay,
  onToggleAudio,
  onSelectShot,
  onPrevShot,
  onNextShot,
  onPrevChapter,
  onNextChapter,
  onChangeQueueMode,
  onOpenEgg,
}: TheaterStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cutFade, setCutFade] = useState(false);
  const [shotProgress, setShotProgress] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const currentShot = chapter.shots[shotIndex] ?? chapter.shots[0];

  // Trigger brief classic cinema cut transition on shot change
  useEffect(() => {
    setCutFade(true);
    setShotProgress(0);
    const timer = window.setTimeout(() => setCutFade(false), 260);
    return () => window.clearTimeout(timer);
  }, [chapter.id, shotIndex]);

  // 60fps Pixel Canvas Animation Loop
  useEffect(() => {
    let rafId = 0;
    let startTime = performance.now();
    let lastTimestamp = startTime;
    let accumulatedShotMs = 0;

    const frame = (now: number) => {
      const dt = now - lastTimestamp;
      lastTimestamp = now;

      if (isPlaying) {
        accumulatedShotMs += dt;
      }

      const duration = currentShot.durationMs || 6000;
      const clampedProgress = Math.min(1, accumulatedShotMs / duration);
      setShotProgress(clampedProgress);

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          renderPixelScene(
            ctx,
            currentShot,
            clampedProgress,
            (now - startTime) / 1000
          );
        }
      }

      if (isPlaying && accumulatedShotMs >= duration) {
        accumulatedShotMs = 0;
        onNextShot();
        return;
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [currentShot, isPlaying, onNextShot]);

  return (
    <section aria-label="像素剧场主银幕" className="mx-auto max-w-[1320px] px-4 py-6 sm:px-8 lg:py-8">
      {/* Queue & Era Strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE6D8]/10 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A69989]">
          <span className="font-medium text-[#D4A84B]">{chapter.kicker}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#EFE6D8]">{chapter.yearLabel}</span>
          {chapter.trophies && chapter.trophies.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#D4A84B]">{chapter.trophies.join(' / ')}</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#1C1715] p-1 border border-[#EFE6D8]/10">
          {QUEUE_OPTIONS.map((opt) => (
            <button
              key={opt.mode}
              type="button"
              onClick={() => onChangeQueueMode(opt.mode)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                queueMode === opt.mode
                  ? 'bg-[#DC052D] text-[#EFE6D8]'
                  : 'text-[#A69989] hover:text-[#EFE6D8]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Screening Grid: 68% Cinema Stage / 32% Multi-Shot Storyboard Rail */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Cinema Screen & Subtitles */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="relative overflow-hidden border border-[#EFE6D8]/15 bg-[#0D0A09] shadow-2xl">
            <div className="relative aspect-video w-full">
              <canvas
                ref={canvasRef}
                width={NATIVE_W}
                height={NATIVE_H}
                className="pixelated h-full w-full block"
              />
              {/* Warm film grain & subtle scanlines */}
              <div className="film-grain-overlay pointer-events-none absolute inset-0 opacity-75" />
              <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-35" />

              {/* Film Cut Curtain */}
              <div
                className={`pointer-events-none absolute inset-0 bg-[#0D0A09] transition-opacity duration-300 ${
                  cutFade ? 'opacity-85' : 'opacity-0'
                }`}
              />

              {/* Subtle Top-Right Shot Counter Overlay (Unboxed Text) */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-2 bg-[#13100F]/75 px-2.5 py-1 text-[11px] font-mono tabular-nums text-[#EFE6D8]">
                <span>{currentShot.shotLabel}</span>
              </div>

              {/* Bottom Cinema Subtitle Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#13100F] via-[#13100F]/80 to-transparent px-5 pb-4 pt-12">
                <p className="max-w-2xl text-sm leading-relaxed text-[#EFE6D8] sm:text-base">
                  {currentShot.subtitle}
                </p>
              </div>
            </div>

            {/* Thin Shot Progress Line */}
            <div className="h-1 w-full bg-[#241E1B]">
              <div
                className="h-full bg-[#DC052D] transition-[width] duration-75"
                style={{width: `${Math.round(shotProgress * 100)}%`}}
              />
            </div>

            {/* Cinema Control Deck */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1C1715] px-4 py-3 border-t border-[#EFE6D8]/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrevChapter}
                  title="上一篇章"
                  className="inline-flex h-10 items-center gap-1 border border-[#EFE6D8]/15 px-3 text-xs text-[#EFE6D8] hover:bg-[#241E1B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                  <span>上一章</span>
                </button>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex h-10 items-center gap-1.5 bg-[#DC052D] px-4 text-xs font-semibold text-[#EFE6D8] hover:bg-[#b80425] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isPlaying ? '暂停放映' : '继续放映'}</span>
                </button>

                <button
                  type="button"
                  onClick={onNextChapter}
                  title="下一篇章"
                  className="inline-flex h-10 items-center gap-1 border border-[#EFE6D8]/15 px-3 text-xs text-[#EFE6D8] hover:bg-[#241E1B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                >
                  <span>下一章</span>
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onPrevShot}
                    aria-label="上一镜头"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#EFE6D8]/15 text-[#A69989] hover:text-[#EFE6D8] hover:bg-[#241E1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-2 font-mono text-xs tabular-nums text-[#A69989]">
                    镜头 {shotIndex + 1} / {chapter.shots.length}
                  </span>
                  <button
                    type="button"
                    onClick={onNextShot}
                    aria-label="下一镜头"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#EFE6D8]/15 text-[#A69989] hover:text-[#EFE6D8] hover:bg-[#241E1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowScore((s) => !s)}
                  className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                    showScore
                      ? 'border-[#EFE6D8]/40 bg-[#241E1B] text-[#EFE6D8]'
                      : 'border-[#EFE6D8]/15 text-[#A69989] hover:text-[#EFE6D8]'
                  }`}
                >
                  <Music className="h-3.5 w-3.5" />
                  <span>{showScore ? '收起简谱' : '南部之星简谱'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleAudio}
                  className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                    audioEnabled
                      ? 'border-[#D4A84B]/60 bg-[#D4A84B]/10 text-[#D4A84B]'
                      : 'border-[#EFE6D8]/15 text-[#A69989] hover:text-[#EFE6D8]'
                  }`}
                >
                  {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  <span>{audioEnabled ? '背景：Stern des Südens' : '开启 Stern des Südens'}</span>
                </button>
              </div>
            </div>
          </div>

          {showScore && (
            <div className="mt-4 border border-[#EFE6D8]/12 bg-[#1C1715] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE6D8]/10 pb-3">
                <div>
                  <h3 className="font-editorial text-base font-semibold text-[#EFE6D8]">
                    Stern des Südens（南部之星）副歌简谱
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A69989]">
                    词曲：Willy Astor · 原调 1 = D（4/4 拍）· 彩蛋时刻自动切换为八音盒怀旧钢琴变奏
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#D4A84B]">
                  D – A – Em – G · Bm – F#m – G – A
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 font-mono text-xs leading-relaxed text-[#EFE6D8] sm:grid-cols-2">
                <div>
                  <div className="text-[#D4A84B]">[D] FC Bayern, [A] Stern des Südens:</div>
                  <div>3 5 3 2 | 1 2 3 -</div>
                </div>
                <div>
                  <div className="text-[#D4A84B]">[Em] du wirst niemals [G] untergeh&apos;n:</div>
                  <div>4 3 2 1 | 7̣ 1 - -</div>
                </div>
                <div>
                  <div className="text-[#D4A84B]">[Bm] weil wir in guten [F#m] wie in schlechten Zeiten:</div>
                  <div>3 6 5 4 | 3 2 1 7̣</div>
                </div>
                <div>
                  <div className="text-[#D4A84B]">[G] zueinan-[A]der steh&apos;n:</div>
                  <div>1 2 3 - | 5 - - -</div>
                </div>
                <div>
                  <div className="text-[#D4A84B]">[D] FC Bayern, [A] Deutscher Meister, [Em] ja, so heißt er, [G] mein Verein:</div>
                  <div>3 5 3 2 | 1 2 3 - | 4 3 2 1 | 7̣ 1 - -</div>
                </div>
                <div>
                  <div className="text-[#D4A84B]">[Bm] ja, so war es, [Em] und so ist es, [G] und so wird es [A] immer [D] sein:</div>
                  <div>3 6 5 4 | 3 2 1 2 | 3 4 5 2 | 1 - - -</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Chapter Essay, Multi-Shot Breakdown & Linked Easter Egg */}
        <aside className="lg:col-span-4 flex flex-col justify-between border border-[#EFE6D8]/10 bg-[#1C1715] p-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#A69989]">
              <span>{queueLabel}</span>
              <span className="font-mono tabular-nums">
                {queueIndex + 1} / {queueTotal}
              </span>
            </div>

            <h1 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#EFE6D8]">
              {chapter.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#A69989]">{chapter.subtitle}</p>

            {/* Historical Note */}
            <div className="mt-5 border-t border-[#EFE6D8]/10 pt-4">
              <div className="text-xs font-medium text-[#D4A84B]">当前镜头史料注记</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#EFE6D8]/90">
                {currentShot.historicalNote}
              </p>
            </div>

            {/* Multi-Shot Storyboard List */}
            <div className="mt-5 border-t border-[#EFE6D8]/10 pt-4">
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-medium text-[#A69989]">
                <Film className="h-3.5 w-3.5" />
                <span>本篇多镜头分镜序列（点击直达）</span>
              </div>
              <div className="space-y-2">
                {chapter.shots.map((shot, idx) => {
                  const active = idx === shotIndex;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => onSelectShot(idx)}
                      className={`w-full text-left px-3 py-2.5 transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                        active
                          ? 'border-[#DC052D]/60 bg-[#241E1B] text-[#EFE6D8]'
                          : 'border-[#EFE6D8]/8 bg-transparent text-[#A69989] hover:border-[#EFE6D8]/20 hover:text-[#EFE6D8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                        <span className={active ? 'text-[#D4A84B]' : 'text-[#A69989]'}>
                          {shot.shotLabel}
                        </span>
                        {active && <span className="text-[11px] text-[#DC052D]">放映中</span>}
                      </div>
                      <div className="mt-1 text-xs font-medium leading-snug">{shot.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Emotional Retired-Star Easter Egg Prompt */}
          {linkedEgg && (
            <div className="mt-6 border border-[#D4A84B]/35 bg-[#241E1B] p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#D4A84B]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>发现关联退役球星彩蛋</span>
              </div>
              <div className="mt-1.5 font-editorial text-base font-medium text-[#EFE6D8]">
                {linkedEgg.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#A69989]">
                {linkedEgg.emotionalLine}
              </p>
              <button
                type="button"
                onClick={() => onOpenEgg(linkedEgg.id)}
                className="mt-3 inline-flex h-9 items-center gap-1.5 border border-[#D4A84B]/50 px-3 text-xs font-medium text-[#D4A84B] hover:bg-[#D4A84B]/15 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
              >
                <span>进入怀旧钢琴彩蛋</span>
              </button>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
