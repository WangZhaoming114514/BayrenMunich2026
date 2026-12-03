import {Play, Sparkles} from 'lucide-react';
import {LEGEND_CHAPTERS, LEGEND_PROFILES} from '../data/legendsData';
import {StoryChapter} from '../types/chronicle';
import {PixelPortrait} from './PixelPortrait';

interface LegendsViewProps {
  onPlayChapter: (chapter: StoryChapter) => void;
  onOpenEgg: (eggId: string) => void;
}

export function LegendsView({onPlayChapter, onOpenEgg}: LegendsViewProps) {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8">
      <div className="mb-8 border-b border-[#EFE6D8]/10 pb-6">
        <p className="text-xs tracking-wider text-[#D4A84B]">1965 – 2026 · 十八位红白脊梁</p>
        <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#EFE6D8]">
          拜仁慕尼黑名宿多镜头故事集
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A69989]">
          每位名宿均由三幕独立机位构成完整人生弧线：青葱登场、巅峰名场面与温和告别。点击即可在银幕安静观看。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LEGEND_PROFILES.map((legend) => {
          const ch = LEGEND_CHAPTERS[legend.chapterId];
          return (
            <article
              key={legend.id}
              className="flex flex-col justify-between border border-[#EFE6D8]/12 bg-[#1C1715] p-5 transition-colors hover:border-[#D4A84B]/40"
            >
              <div>
                <div className="flex items-start gap-4">
                  <PixelPortrait
                    number={legend.number}
                    kitStyle={legend.kitStyle}
                    hairColor={legend.hairColor}
                    size={58}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs tabular-nums text-[#D4A84B]">
                      #{legend.number} · {legend.years}
                    </div>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[#EFE6D8]">
                      {legend.name}
                    </h3>
                    <div className="text-xs text-[#A69989]">{legend.role}</div>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#EFE6D8]/10 pt-3 text-xs text-[#EFE6D8]/85">
                  {legend.honoursSummary}
                </div>

                <p className="mt-3 font-editorial text-sm italic leading-relaxed text-[#EFE6D8]/80">
                  {legend.quote}
                </p>

                {ch && (
                  <ul className="mt-4 space-y-1 border-t border-[#EFE6D8]/8 pt-3 text-xs text-[#A69989]">
                    {ch.shots.map((s) => (
                      <li key={s.id} className="truncate">
                        <span className="font-mono text-[#D4A84B]/80">
                          {s.shotLabel.split('·')[0].trim()}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{s.title}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EFE6D8]/8 pt-3">
                {ch && (
                  <button
                    type="button"
                    onClick={() => onPlayChapter(ch)}
                    className="inline-flex h-10 items-center gap-1.5 bg-[#241E1B] border border-[#EFE6D8]/15 px-3.5 text-xs font-medium text-[#EFE6D8] hover:border-[#DC052D] hover:bg-[#DC052D] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>观看三幕故事</span>
                  </button>
                )}

                {legend.linkedEggId && (
                  <button
                    type="button"
                    onClick={() => onOpenEgg(legend.linkedEggId!)}
                    className="inline-flex h-10 items-center gap-1.5 border border-[#D4A84B]/35 px-3 text-xs font-medium text-[#D4A84B] hover:bg-[#D4A84B]/15 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>告别彩蛋</span>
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
