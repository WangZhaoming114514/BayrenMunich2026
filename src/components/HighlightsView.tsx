import {useState} from 'react';
import {Play} from 'lucide-react';
import {ERAS, HIGHLIGHT_SEASON_CHAPTERS} from '../data/erasAndSeasons';
import {StoryChapter} from '../types/chronicle';

interface HighlightsViewProps {
  onPlayChapter: (chapter: StoryChapter) => void;
}

type HighlightFilter = 'all' | 'ucl' | 'treble' | 'double' | 'milestone';

export function HighlightsView({onPlayChapter}: HighlightsViewProps) {
  const [filter, setFilter] = useState<HighlightFilter>('all');
  const chapters = Object.values(HIGHLIGHT_SEASON_CHAPTERS);

  const filtered = chapters.filter((ch) => {
    const t = (ch.trophies ?? []).join(' ');
    if (filter === 'ucl') return t.includes('欧冠') || t.includes('优胜者杯') || t.includes('联盟杯');
    if (filter === 'treble') return t.includes('六冠王') || (t.includes('欧冠') && t.includes('德国杯'));
    if (filter === 'double') return t.includes('德甲') && t.includes('德国杯');
    if (filter === 'milestone') return !t.includes('欧冠') || ch.yearLabel === '1998/99' || ch.yearLabel === '2011/12' || ch.yearLabel === '2025/26';
    return true;
  });

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8">
      {/* Header & Era Key Art Strip */}
      <div className="mb-8 border-b border-[#EFE6D8]/10 pb-6">
        <p className="text-xs tracking-wider text-[#D4A84B]">1965 – 2026 · 历年关键冠军与名场面多镜头精绘</p>
        <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#EFE6D8]">
          红白记忆的二十四座灯塔
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A69989]">
          从1965年绿森林初啼到2025/26赛季122球双冠王，每一个关键年份均配有二至四个独立电影机位，还原从更衣室到绝杀瞬间的完整呼吸。
        </p>

        {/* Era Key Art Quartet */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[ERAS[0], ERAS[1], ERAS[4], ERAS[5]].map((era) => (
            <div key={era.id} className="overflow-hidden border border-[#EFE6D8]/12 bg-[#1C1715]">
              <div className="relative aspect-video w-full overflow-hidden bg-[#241E1B]">
                <img
                  src={era.coverImage}
                  alt={era.title}
                  referrerPolicy="no-referrer"
                  className="pixelated h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13100F] via-transparent to-transparent" />
              </div>
              <div className="p-3.5">
                <div className="font-mono text-[11px] tabular-nums text-[#D4A84B]">{era.span}</div>
                <div className="mt-1 font-editorial text-base font-medium text-[#EFE6D8]">
                  {era.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 bg-[#1C1715] p-1 border border-[#EFE6D8]/10">
          {[
            {id: 'all', label: `全部名场面 (${chapters.length})`},
            {id: 'ucl', label: '欧战登顶夜'},
            {id: 'treble', label: '三冠与六冠伟业'},
            {id: 'double', label: '国内双冠王'},
            {id: 'milestone', label: '历史转折与纪录'},
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as HighlightFilter)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                filter === tab.id
                  ? 'bg-[#DC052D] text-[#EFE6D8]'
                  : 'text-[#A69989] hover:text-[#EFE6D8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ch) => (
          <article
            key={ch.id}
            className="flex flex-col justify-between border border-[#EFE6D8]/12 bg-[#1C1715] p-5 transition-colors hover:border-[#D4A84B]/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#A69989]">
                <span className="font-mono tabular-nums font-semibold text-[#D4A84B]">
                  {ch.yearLabel}
                </span>
                <span className="font-mono tabular-nums">{ch.shots.length} 组镜头</span>
              </div>

              <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#EFE6D8]">
                {ch.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A69989]">{ch.subtitle}</p>

              {ch.trophies && ch.trophies.length > 0 && (
                <div className="mt-3 text-xs text-[#EFE6D8]/85">
                  {ch.trophies.join(' · ')}
                </div>
              )}

              {/* Shot Preview List */}
              <ul className="mt-4 space-y-1 border-t border-[#EFE6D8]/10 pt-3 text-xs text-[#A69989]">
                {ch.shots.map((s) => (
                  <li key={s.id} className="truncate">
                    <span className="font-mono text-[#D4A84B]/80">{s.shotLabel.split('/')[0].trim()}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{s.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-3 border-t border-[#EFE6D8]/8">
              <button
                type="button"
                onClick={() => onPlayChapter(ch)}
                className="inline-flex h-10 items-center gap-2 bg-[#241E1B] border border-[#EFE6D8]/15 px-4 text-xs font-medium text-[#EFE6D8] hover:border-[#DC052D] hover:bg-[#DC052D] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>放映本篇多镜头</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
