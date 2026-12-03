import {useState} from 'react';
import {Play} from 'lucide-react';
import {ERAS, getSeasonChapter, SEASONS_ARCHIVE} from '../data/erasAndSeasons';
import {EraId, SeasonRecord, StoryChapter} from '../types/chronicle';

interface ChronicleViewProps {
  onPlayChapter: (chapter: StoryChapter) => void;
}

type ChronicleFilter = 'all' | 'champions' | 'europe' | 'highlights';

export function ChronicleView({onPlayChapter}: ChronicleViewProps) {
  const [selectedEra, setSelectedEra] = useState<EraId | 'all'>('all');
  const [filter, setFilter] = useState<ChronicleFilter>('all');

  const filtered = SEASONS_ARCHIVE.filter((s) => {
    if (selectedEra !== 'all' && s.eraId !== selectedEra) return false;
    if (filter === 'champions') return s.trophies.length > 0;
    if (filter === 'europe') {
      return s.trophies.some(
        (t) => t.includes('欧冠') || t.includes('优胜者杯') || t.includes('联盟杯') || t.includes('六冠王')
      );
    }
    if (filter === 'highlights') return s.isHighlight;
    return true;
  });

  const handlePlaySeason = (record: SeasonRecord) => {
    onPlayChapter(getSeasonChapter(record));
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8">
      <div className="mb-6 border-b border-[#EFE6D8]/10 pb-6">
        <p className="text-xs tracking-wider text-[#D4A84B]">1965/66 – 2025/26 · 61 个德甲赛季无一遗漏</p>
        <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#EFE6D8]">
          拜仁慕尼黑完整编年全史
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A69989]">
          自1965年升入德甲以来全部61个赛季档案。点击任意一年，即可在像素剧场观看该赛季的多镜头记忆。
        </p>
      </div>

      {/* Era Filter & Trophy Filter */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 bg-[#1C1715] p-1 border border-[#EFE6D8]/10">
          <button
            type="button"
            onClick={() => setSelectedEra('all')}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
              selectedEra === 'all'
                ? 'bg-[#DC052D] text-[#EFE6D8]'
                : 'text-[#A69989] hover:text-[#EFE6D8]'
            }`}
          >
            全时代 (61季)
          </button>
          {ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setSelectedEra(era.id)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                selectedEra === era.id
                  ? 'bg-[#DC052D] text-[#EFE6D8]'
                  : 'text-[#A69989] hover:text-[#EFE6D8]'
              }`}
            >
              {era.span}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#1C1715] p-1 border border-[#EFE6D8]/10">
          {[
            {id: 'all', label: '全部赛季'},
            {id: 'champions', label: '夺冠年份'},
            {id: 'europe', label: '欧战问鼎'},
            {id: 'highlights', label: '重点多镜头精绘'},
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id as ChronicleFilter)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B] ${
                filter === f.id
                  ? 'bg-[#241E1B] text-[#D4A84B]'
                  : 'text-[#A69989] hover:text-[#EFE6D8]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Archival Ledger */}
      <div className="border border-[#EFE6D8]/12 bg-[#1C1715]">
        <div className="hidden md:grid md:grid-cols-12 gap-4 border-b border-[#EFE6D8]/10 px-5 py-3 text-xs font-medium text-[#A69989]">
          <div className="col-span-2">赛季</div>
          <div className="col-span-2">德甲名次 / 荣誉</div>
          <div className="col-span-2">主帅 / 金靴</div>
          <div className="col-span-4">赛季胶片笔记</div>
          <div className="col-span-2 text-right">剧场放映</div>
        </div>

        <div className="divide-y divide-[#EFE6D8]/8">
          {filtered.map((s) => {
            const hasHonour = s.trophies.length > 0;
            return (
              <div
                key={s.id}
                className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-12 md:items-center md:gap-4 hover:bg-[#241E1B]/70 transition-colors"
              >
                <div className="md:col-span-2 flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#EFE6D8]">
                    {s.season}
                  </span>
                  {s.isHighlight && (
                    <span className="text-[11px] font-medium text-[#D4A84B]">· 精绘</span>
                  )}
                </div>

                <div className="md:col-span-2 text-xs leading-relaxed">
                  <div className={hasHonour ? 'font-medium text-[#D4A84B]' : 'text-[#EFE6D8]'}>
                    {s.bundesligaRank}
                  </div>
                  {s.trophies.length > 0 && (
                    <div className="mt-0.5 text-[#A69989]">{s.trophies.join(' · ')}</div>
                  )}
                </div>

                <div className="md:col-span-2 text-xs leading-relaxed text-[#A69989]">
                  <div className="text-[#EFE6D8]/90">{s.coach}</div>
                  <div className="mt-0.5 font-mono tabular-nums">{s.topScorer}</div>
                </div>

                <div className="md:col-span-4 text-xs leading-relaxed text-[#A69989]">
                  {s.summary}
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <button
                    type="button"
                    onClick={() => handlePlaySeason(s)}
                    className="inline-flex h-9 items-center gap-1.5 border border-[#EFE6D8]/15 px-3 text-xs font-medium text-[#EFE6D8] hover:border-[#DC052D] hover:bg-[#DC052D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84B]"
                  >
                    <Play className="h-3 w-3" />
                    <span>{s.isHighlight ? '3 镜放映' : '2 镜放映'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
