import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  MapPin,
  Phone,
  Search,
  Type,
} from 'lucide-react';
import { CHEONAN_BUSINESS_UNITS, CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import { SENIOR_PROGRAM_GUIDES } from '../data/jobPrograms';
import type {
  MBTITypeCode,
  SeniorProgramType,
  TextSizeMode,
} from '../types/mbti';

interface ProgramsViewProps {
  textSize: TextSizeMode;
  onChangeTextSize: (size: TextSizeMode) => void;
  savedJobIds: string[];
  onToggleSaveJob: (unitId: string) => void;
  onInspectType: (code: MBTITypeCode) => void;
  onStartQuiz: () => void;
}

const PROGRAM_TABS: Array<'전체' | SeniorProgramType> = [
  '전체',
  '노인공익활동',
  '노인역량활용',
  '공동체사업단',
  '취업알선형',
];

export function ProgramsView({
  textSize,
  onChangeTextSize,
  savedJobIds,
  onToggleSaveJob,
  onInspectType,
  onStartQuiz,
}: ProgramsViewProps) {
  const [selectedProgram, setSelectedProgram] = useState<'전체' | SeniorProgramType>('전체');
  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHEONAN_BUSINESS_UNITS.filter((unit) => {
      if (selectedProgram !== '전체' && unit.programType !== selectedProgram) return false;
      if (onlySaved && !savedJobIds.includes(unit.id)) return false;
      if (!q) return true;
      return (
        unit.name.toLowerCase().includes(q) ||
        unit.activitySummary.toLowerCase().includes(q) ||
        unit.location.toLowerCase().includes(q) ||
        unit.environment.toLowerCase().includes(q) ||
        unit.matchedTypes.some((typeCode) => typeCode.toLowerCase().includes(q))
      );
    });
  }, [selectedProgram, onlySaved, savedJobIds, searchQuery]);

  return (
    <main className="bg-[#F6F7F6] pb-20">
      {/* Intro Header & Official Connection Bar */}
      <section className="bg-white border-b border-[#E2E6E3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C48] mb-2">
                {CHEONAN_CLUB_INFO.name} 운영사업단 전체 안내
              </p>
              <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#141A17] tracking-tight mb-3">
                천안시시니어클럽 4대 노인일자리와 {CHEONAN_BUSINESS_UNITS.length}개 운영사업단을 한눈에 확인하세요
              </h1>
              <p className="text-base text-[#4A5550]">
                노인공익활동·노인역량활용·공동체사업단·취업알선형 각 사업단의 활동 내용과 어울리는
                MBTI 유형을 비교하고, 공식 홈페이지에서 최신 모집 안내를 확인하실 수 있습니다.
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

              <a
                href={CHEONAN_CLUB_INFO.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0F5C48] bg-[#EFF6F3] border border-[#C6DDD3] rounded-xl hover:bg-[#E3F0EA] transition-colors whitespace-nowrap shrink-0"
              >
                <span>공식 홈페이지 바로가기</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onStartQuiz}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F5C48] rounded-xl hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
              >
                성향 테스트로 추천받기
              </button>
            </div>
          </div>

          {/* Official Contact Summary Row */}
          <div className="mt-8 pt-6 border-t border-[#E8ECE9] flex flex-wrap items-center justify-between gap-4 text-sm text-[#4A5550]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#0F5C48] shrink-0" aria-hidden="true" />
                <span>{CHEONAN_CLUB_INFO.mainAddress}</span>
              </span>
              <a
                href={`tel:${CHEONAN_CLUB_INFO.mainPhone}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#0F5C48] hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CHEONAN_CLUB_INFO.mainPhone}</span>
              </a>
            </div>
            <span className="text-xs sm:text-sm text-[#5A6760]">{CHEONAN_CLUB_INFO.officeHours}</span>
          </div>
        </div>
      </section>

      {/* 4 Official Program Tracks */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10">
        <div className="mb-6">
          <p className="text-sm font-medium text-[#0F5C48] mb-1">
            01. 천안시시니어클럽 4대 사업 유형
          </p>
          <h2 className="font-editorial text-2xl font-bold text-[#141A17]">
            참여 대상과 활동 시간에 맞춰 분야를 선택해 보세요
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {SENIOR_PROGRAM_GUIDES.map((guide, index) => (
            <article
              key={guide.type}
              className="bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono tabular-nums text-xs font-semibold text-[#0F5C48] mb-2">
                  0{index + 1} · {guide.type}
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#141A17] mb-3">
                  {guide.officialName}
                </h3>
                <p className="text-sm sm:text-base text-[#44504A] leading-relaxed mb-5">
                  {guide.summary}
                </p>
              </div>

              <dl className="pt-4 border-t border-[#E8ECE9] space-y-2.5 text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <dt className="text-[#64716A] sm:w-24 shrink-0">참여 대상</dt>
                  <dd className="font-medium text-[#141A17]">{guide.eligibility}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <dt className="text-[#64716A] sm:w-24 shrink-0">활동 시간</dt>
                  <dd className="font-medium text-[#141A17]">{guide.typicalSchedule}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <dt className="text-[#64716A] sm:w-24 shrink-0">대표 사업단</dt>
                  <dd className="text-[#36423C]">{guide.examples.join(' · ')}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-4">
                  <dt className="text-[#64716A] sm:w-24 shrink-0">접수·문의</dt>
                  <dd className="font-medium text-[#0F5C48]">{guide.whereToApply}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* All 27 Real Cheonan Business Units Explorer */}
        <div className="border-t border-[#DDE3DF] pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-medium text-[#0F5C48] mb-1">
                02. 천안시시니어클럽 운영사업단 목록
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#141A17]">
                운영사업단 모아보기
                <span className="ml-2.5 font-mono tabular-nums text-base font-medium text-[#5E6B64]">
                  ({filteredUnits.length}개 사업단)
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              aria-pressed={onlySaved}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                onlySaved
                  ? 'bg-[#EFF6F3] border-[#0F5C48] text-[#0F5C48]'
                  : 'bg-white border-[#D4DCD8] text-[#28332D] hover:bg-[#F3F5F4]'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              <span>관심 담은 사업단만 보기 ({savedJobIds.length})</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAEFEA] rounded-xl">
              {PROGRAM_TABS.map((tab) => {
                const isActive = selectedProgram === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedProgram(tab)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#141A17] shadow-xs'
                        : 'text-[#4E5A54] hover:text-[#141A17]'
                    }`}
                  >
                    {tab}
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="사업단명(호두과자, 도서관, 카페) 또는 MBTI"
                aria-label="천안시시니어클럽 운영사업단 검색"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D4DCD8] rounded-xl text-[#141A17] placeholder:text-[#78857E] focus:border-[#0F5C48] focus:outline-none"
              />
            </div>
          </div>

          {filteredUnits.length === 0 ? (
            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-10 text-center">
              <p className="text-base text-[#4A5550] mb-4">
                {onlySaved
                  ? '아직 관심 담은 사업단이 없습니다. 마음에 드는 사업단의 ‘관심 담기’를 눌러보세요.'
                  : '조건에 맞는 사업단이 없습니다. 검색어나 분야 필터를 초기화해 보세요.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlySaved(false);
                  setSelectedProgram('전체');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-semibold text-[#0F5C48] border border-[#0F5C48] rounded-lg hover:bg-[#EFF6F3] transition-colors"
              >
                전체 사업단 다시 보기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredUnits.map((unit) => {
                const isSaved = savedJobIds.includes(unit.id);
                return (
                  <article
                    key={unit.id}
                    className="bg-white border border-[#E2E6E3] rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="text-xs sm:text-sm text-[#55615C] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-semibold text-[#0F5C48]">{unit.programType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{unit.location}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSaveJob(unit.id)}
                          aria-pressed={isSaved}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                            isSaved
                              ? 'bg-[#EFF6F3] border-[#0F5C48] text-[#0F5C48]'
                              : 'bg-white border-[#D6DDD9] text-[#4A5550] hover:border-[#0F5C48]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>담김</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>관심 담기</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#141A17] mb-2">
                        {unit.name}
                      </h3>

                      <p className="text-sm text-[#44504A] leading-relaxed mb-4">
                        {unit.activitySummary}
                      </p>

                      <dl className="text-xs sm:text-sm text-[#5A6760] space-y-1 mb-4">
                        <div className="flex gap-2">
                          <dt className="shrink-0">참여 대상:</dt>
                          <dd className="text-[#1F2A24]">{unit.eligibility}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="shrink-0">활동 시간:</dt>
                          <dd className="text-[#1F2A24]">{unit.schedule}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="pt-3.5 border-t border-[#ECEFED] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[#64716A]">잘 맞는 유형</span>
                        {unit.matchedTypes.map((code, i) => (
                          <span key={code} className="inline-flex items-center gap-2">
                            {i > 0 && (
                              <span className="text-[#C5CFCB]" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => onInspectType(code)}
                              className="font-mono font-semibold text-[#0F5C48] hover:underline"
                            >
                              {code}
                            </button>
                          </span>
                        ))}
                      </div>

                      <a
                        href={unit.homepageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#1F2A24] hover:text-[#0F5C48] whitespace-nowrap shrink-0"
                      >
                        <span>홈페이지 안내</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
