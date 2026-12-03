import {Play, Sparkles} from 'lucide-react';
import {EASTER_EGG_CHAPTERS, EASTER_EGGS} from '../data/easterEggsData';
import {StoryChapter} from '../types/chronicle';

interface EasterEggsViewProps {
  watchedEggIds: string[];
  onPlayChapter: (chapter: StoryChapter, eggId: string) => void;
}

export function EasterEggsView({watchedEggIds, onPlayChapter}: EasterEggsViewProps) {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EFE6D8]/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs tracking-wider text-[#D4A84B]">退役球星感人彩蛋 · 专属柔光慢镜头</p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#EFE6D8]">
            散场之后，灯光未灭的十四封底片
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A69989]">
            那些在喧嚣掌声落尽后留下的温柔瞬间——开启 8-bit 音效后，彩蛋将伴随低保真怀旧钢琴旋律缓缓放映。
          </p>
        </div>
        <div className="font-mono text-xs tabular-nums text-[#D4A84B] shrink-0">
          已珍藏观影 {watchedEggIds.length} / {EASTER_EGGS.length}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {EASTER_EGGS.map((egg, index) => {
          const ch = EASTER_EGG_CHAPTERS[egg.chapterId];
          const watched = watchedEggIds.includes(egg.id);

          return (
            <article
              key={egg.id}
              className="flex flex-col justify-between border border-[#D4A84B]/25 bg-[#1C1715] p-5 transition-colors hover:border-[#D4A84B]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#A69989]">
                  <span className="font-mono tabular-nums text-[#D4A84B]">
                    {String(index + 1).padStart(2, '0')} · {egg.yearContext}
                  </span>
                  <span>{watched ? '已重温' : '未拆封底片'}</span>
                </div>

                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#EFE6D8]">
                  {egg.title}
                </h3>
                <div className="mt-1 text-xs font-medium text-[#D4A84B]/90">
                  {egg.playerTag} · {egg.triggerHint}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#A69989]">{egg.emotionalLine}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EFE6D8]/8 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A69989]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D4A84B]" />
                  <span>{ch?.shots.length ?? 2} 组慢镜头 · 钢琴独奏</span>
                </span>

                {ch && (
                  <button
                    type="button"
                    onClick={() => onPlayChapter(ch, egg.id)}
                    className="inline-flex h-10 items-center gap-1.5 border border-[#D4A84B]/50 bg-[#241E1B] px-4 text-xs font-medium text-[#D4A84B] hover:bg-[#D4A84B] hover:text-[#13100F] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>静心观影</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
