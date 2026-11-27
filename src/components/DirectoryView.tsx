import { useMemo, useState } from 'react';
import { ArrowRight, Search, Type } from 'lucide-react';
import { MBTI_TYPE_LIST } from '../data/mbtiProfiles';
import type { MBTITypeCode, TemperamentGroup, TextSizeMode } from '../types/mbti';
import { ImageWithFallback } from './ImageWithFallback';

interface DirectoryViewProps {
  initialGroup: TemperamentGroup | 'ALL';
  textSize: TextSizeMode;
  onChangeTextSize: (size: TextSizeMode) => void;
  onSelectType: (code: MBTITypeCode) => void;
  onStartQuiz: () => void;
}

const GROUP_TABS: Array<{ key: TemperamentGroup | 'ALL'; label: string }> = [
  { key: 'ALL', label: '전체 16유형' },
  { key: 'SJ', label: '안정·실무형 (SJ)' },
  { key: 'SP', label: '현장·기술형 (SP)' },
  { key: 'NF', label: '소통·나눔형 (NF)' },
  { key: 'NT', label: '기획·전문형 (NT)' },
];

export function DirectoryView({
  initialGroup,
  textSize,
  onChangeTextSize,
  onSelectType,
  onStartQuiz,
}: DirectoryViewProps) {
  const [selectedGroup, setSelectedGroup] = useState<TemperamentGroup | 'ALL'>(initialGroup);
  const [query, setQuery] = useState('');

  const filteredProfiles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MBTI_TYPE_LIST.filter((profile) => {
      const matchesGroup = selectedGroup === 'ALL' || profile.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!normalized) return true;

      const inHeader =
        profile.code.toLowerCase().includes(normalized) ||
        profile.personaTitle.toLowerCase().includes(normalized) ||
        profile.tagline.toLowerCase().includes(normalized) ||
        profile.groupLabel.toLowerCase().includes(normalized);
      const inJobs = profile.jobs.some(
        (job) =>
          job.title.toLowerCase().includes(normalized) ||
          job.programType.toLowerCase().includes(normalized)
      );
      return inHeader || inJobs;
    });
  }, [selectedGroup, query]);

  return (
    <main className="bg-[#F6F7F6] pb-20">
      {/* Page Intro & Controls */}
      <section className="bg-white border-b border-[#E2E6E3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C48] mb-2">
                천안시시니어클럽 · 16가지 시니어 일자리 유형 도감
              </p>
              <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#141A17] tracking-tight mb-3">
                나의 MBTI와 가족·지인의 성향별 천안시시니어클럽 추천사업단을 살펴보세요
              </h1>
              <p className="text-base text-[#4A5550]">
                이미 알고 있는 MBTI가 있다면 아래에서 바로 선택해 성향별 대표 이미지와 추천사업단 4곳을 확인할 수 있습니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 text-sm text-[#4A5550]">
                <Type className="w-4 h-4 text-[#0F5C48]" aria-hidden="true" />
                <div
                  role="group"
                  aria-label="글자 크기"
                  className="inline-flex items-center p-0.5 bg-[#EFF2F0] rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => onChangeTextSize('normal')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      textSize === 'normal'
                        ? 'bg-white text-[#141A17] shadow-xs'
                        : 'text-[#525E58] hover:text-[#141A17]'
                    }`}
                  >
                    보통
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTextSize('large')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      textSize === 'large'
                        ? 'bg-white text-[#141A17] shadow-xs'
                        : 'text-[#525E58] hover:text-[#141A17]'
                    }`}
                  >
                    크게
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onStartQuiz}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C48] rounded-xl hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
              >
                내 MBTI 테스트하기
              </button>
            </div>
          </div>

          {/* Filter Tabs & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFF2F0] rounded-xl">
              {GROUP_TABS.map((tab) => {
                const isActive = selectedGroup === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedGroup(tab.key)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#141A17] shadow-xs'
                        : 'text-[#4E5A54] hover:text-[#141A17]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-[#6B7871] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="유형(ISFJ) 또는 사업단(도서관, 호두과자, 별무리)"
                aria-label="유형 또는 사업단 검색"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAFBF9] border border-[#D4DCD8] rounded-xl text-[#141A17] placeholder:text-[#78857E] focus:bg-white focus:border-[#0F5C48] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 16 Types Grid with Persona Images */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10">
        {filteredProfiles.length === 0 ? (
          <div className="bg-white border border-[#E2E6E3] rounded-2xl p-12 text-center">
            <p className="text-base text-[#4A5550] mb-4">
              ‘{query}’에 해당하는 유형이나 사업단을 찾지 못했습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedGroup('ALL');
              }}
              className="px-4 py-2 text-sm font-semibold text-[#0F5C48] border border-[#0F5C48] rounded-lg hover:bg-[#EFF6F3] transition-colors"
            >
              전체 16가지 유형 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProfiles.map((profile) => (
              <button
                key={profile.code}
                type="button"
                onClick={() => onSelectType(profile.code)}
                className="group text-left bg-white border border-[#E2E6E3] rounded-2xl overflow-hidden hover:border-[#0F5C48] transition-colors flex flex-col justify-between"
              >
                <div className="w-full">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEFEA] border-b border-[#ECEFED]">
                    <ImageWithFallback
                      src={profile.image}
                      alt={profile.imageAlt}
                      fallbackTitle={`${profile.code} ${profile.personaTitle}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 pb-4">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-lg font-semibold text-[#0F5C48]">
                        {profile.code}
                      </span>
                      <span className="text-xs font-medium text-[#5E6B64]">
                        {profile.groupLabel}
                      </span>
                    </div>

                    <h2 className="font-editorial text-lg font-bold text-[#141A17] group-hover:text-[#0F5C48] transition-colors mb-2">
                      {profile.personaTitle}
                    </h2>

                    <p className="text-sm text-[#4E5A54] leading-relaxed">{profile.tagline}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3.5 border-t border-[#ECEFED] w-full">
                  <p className="text-xs text-[#64716A] mb-1.5">대표 추천사업단</p>
                  <p className="text-xs sm:text-sm font-medium text-[#22302A] line-clamp-2 mb-3">
                    {profile.jobs[0].title} · {profile.jobs[1].title}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C48]">
                    <span>추천사업단 보기</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
