import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Printer,
  RotateCcw,
  Type,
} from 'lucide-react';
import { CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import { MBTI_PROFILES } from '../data/mbtiProfiles';
import type {
  MBTITypeCode,
  SeniorProgramType,
  TestResultRecord,
  TextSizeMode,
} from '../types/mbti';
import { buildShareSummaryText } from '../utils/scoring';
import { ImageWithFallback } from './ImageWithFallback';

interface ResultViewProps {
  result: TestResultRecord;
  textSize: TextSizeMode;
  onChangeTextSize: (size: TextSizeMode) => void;
  savedJobIds: string[];
  onToggleSaveJob: (unitId: string) => void;
  onRetakeQuiz: () => void;
  onInspectType: (code: MBTITypeCode) => void;
  onOpenDirectory: () => void;
  onOpenPrograms: () => void;
}

const PROGRAM_FILTERS: Array<'전체' | SeniorProgramType> = [
  '전체',
  '노인공익활동',
  '노인역량활용',
  '공동체사업단',
  '취업알선형',
];

export function ResultView({
  result,
  textSize,
  onChangeTextSize,
  savedJobIds,
  onToggleSaveJob,
  onRetakeQuiz,
  onInspectType,
  onOpenDirectory,
  onOpenPrograms,
}: ResultViewProps) {
  const [programFilter, setProgramFilter] = useState<'전체' | SeniorProgramType>('전체');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [addressCopied, setAddressCopied] = useState(false);

  const profile = MBTI_PROFILES[result.code];
  const partnerProfile = MBTI_PROFILES[profile.partnerCode];

  const filteredJobs = useMemo(() => {
    if (programFilter === '전체') return profile.jobs;
    return profile.jobs.filter((job) => job.programType === programFilter);
  }, [profile.jobs, programFilter]);

  const savedInThisProfileCount = profile.jobs.filter((job) =>
    savedJobIds.includes(job.unitId)
  ).length;

  const handleCopySummary = async () => {
    const summaryText = buildShareSummaryText(profile, savedJobIds);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2400);
    } catch {
      setCopyStatus('error');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CHEONAN_CLUB_INFO.mainAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="bg-[#F6F7F6] pb-20">
      {/* Top Action & Accessibility Strip */}
      <div className="no-print bg-white border-b border-[#E2E6E3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#4A5550]">
            <Type className="w-4 h-4 text-[#0F5C48] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[#141A17] whitespace-nowrap">글자 크기</span>
            <div
              role="group"
              aria-label="글자 크기 조절"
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
                크게 보기
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#1F2A24] bg-white border border-[#CFD7D3] rounded-lg hover:bg-[#F3F5F4] transition-colors whitespace-nowrap shrink-0"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-[#0F5C48]" aria-hidden="true" />
                  <span className="text-[#0F5C48]">결과가 복사되었습니다</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copyStatus === 'error' ? '복사 실패 (인쇄 이용)' : '카카오톡·문자용 복사'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#1F2A24] bg-white border border-[#CFD7D3] rounded-lg hover:bg-[#F3F5F4] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>결과 인쇄</span>
            </button>

            <button
              type="button"
              onClick={onRetakeQuiz}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F5C48] rounded-lg hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{result.isFromQuiz ? '다시 검사하기' : '내 성향 검사하기'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Report Container */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 space-y-10">
        {/* 1. Hero Persona Summary & Persona Editorial Photo */}
        <section className="print-break-avoid bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-8 border-b border-[#E8ECE9]">
            {/* Left: MBTI Persona Overview */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#55615C] mb-3">
                  <span className="font-semibold text-[#0F5C48]">
                    {result.isFromQuiz
                      ? '천안시시니어클럽 성향 테스트 결과'
                      : '천안시시니어클럽 16가지 유형 상세'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.groupLabel}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4">
                  <span className="font-mono text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F5C48]">
                    {profile.code}
                  </span>
                  <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#141A17] tracking-tight">
                    {profile.personaTitle}
                  </h1>
                </div>

                <p className="text-lg font-medium text-[#22302A] mb-4">{profile.tagline}</p>
                <p className="text-base text-[#44504A] leading-relaxed">{profile.description}</p>
              </div>

              <div className="mt-7 pt-6 border-t border-[#ECEFED]">
                <h2 className="font-editorial text-lg font-bold text-[#141A17] mb-3">
                  사업단 현장에서 빛나는 3가지 강점
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#36423C]">
                  {profile.workStrengths.map((strength, index) => (
                    <li key={strength} className="flex items-start gap-3">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#0F5C48] pt-1 shrink-0">
                        0{index + 1}
                      </span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Bespoke MBTI Persona Editorial Photo */}
            <div className="lg:col-span-5 flex flex-col">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/3] lg:flex-1 rounded-xl overflow-hidden border border-[#E2E6E3] bg-[#EAEFEA]">
                  <ImageWithFallback
                    src={profile.image}
                    alt={profile.imageAlt}
                    fallbackTitle={`${profile.code} ${profile.personaTitle}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs sm:text-sm text-[#5A6760] flex items-center justify-between gap-2">
                  <span>{profile.imageCaption}</span>
                  <span className="font-mono font-semibold text-[#0F5C48] shrink-0">
                    {profile.code}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-Axis Tendency Breakdown (Clean 2x2 Grid below Persona Split) */}
          <div className="pt-8">
            <div className="flex items-baseline justify-between gap-2 mb-5">
              <h2 className="font-editorial text-lg font-bold text-[#141A17]">
                4가지 성향 지표 분석
              </h2>
              <span className="text-xs text-[#64716A]">
                {result.isFromQuiz ? '응답 기반 비율' : '유형 대표 경향'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                {result.axisBreakdowns.map((item) => {
                  const leftDominant = item.dominantPole === item.leftPole;
                  return (
                    <div key={item.axis}>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                        <span
                          className={
                            leftDominant
                              ? 'font-semibold text-[#0F5C48]'
                              : 'font-medium text-[#64716A]'
                          }
                        >
                          {item.leftLabel}
                        </span>
                        <span
                          className={
                            !leftDominant
                              ? 'font-semibold text-[#0F5C48]'
                              : 'font-medium text-[#64716A]'
                          }
                        >
                          {item.rightLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#141A17] w-9">
                          {item.leftPercent}%
                        </span>
                        <div className="flex-1 h-2.5 bg-[#EAEFEA] rounded-full overflow-hidden flex">
                          <div
                            className={`h-full transition-all duration-300 ${
                              leftDominant ? 'bg-[#0F5C48]' : 'bg-[#B9C7C1]'
                            }`}
                            style={{ width: `${item.leftPercent}%` }}
                          />
                          <div
                            className={`h-full transition-all duration-300 ${
                              !leftDominant ? 'bg-[#0F5C48]' : 'bg-[#D7E0DC]'
                            }`}
                            style={{ width: `${item.rightPercent}%` }}
                          />
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#141A17] w-9 text-right">
                          {item.rightPercent}%
                        </span>
                      </div>

                      <p className="text-xs text-[#525E58] leading-relaxed">{item.summary}</p>
                    </div>
                  );
              })}
            </div>
          </div>
        </section>

        {/* 2. Recommended Cheonan Senior Club Business Units */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-medium text-[#0F5C48] mb-1">
                01. {profile.code} 맞춤 {CHEONAN_CLUB_INFO.name} 추천사업단
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141A17] tracking-tight">
                내 성향과 가장 잘 어울리는 천안시시니어클럽 운영사업단 4선
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-1.5 p-1 bg-[#EAEFEA] rounded-xl">
              {PROGRAM_FILTERS.map((filterOption) => {
                const isActive = programFilter === filterOption;
                return (
                  <button
                    key={filterOption}
                    type="button"
                    onClick={() => setProgramFilter(filterOption)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#141A17] shadow-xs'
                        : 'text-[#4E5A54] hover:text-[#141A17]'
                    }`}
                  >
                    {filterOption}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-8 text-center">
              <p className="text-base text-[#4A5550] mb-4">
                선택하신 ‘{programFilter}’ 분야에는 이 유형의 대표 추천사업단이 없습니다.
              </p>
              <button
                type="button"
                onClick={() => setProgramFilter('전체')}
                className="px-4 py-2 text-sm font-semibold text-[#0F5C48] border border-[#0F5C48] rounded-lg hover:bg-[#EFF6F3] transition-colors"
              >
                추천사업단 4곳 모두 보기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job, idx) => {
                const isSaved = savedJobIds.includes(job.unitId);
                return (
                  <article
                    key={job.id}
                    className="print-break-avoid bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="text-xs sm:text-sm text-[#55615C] flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-mono tabular-nums font-semibold text-[#0F5C48]">
                            추천 0{idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#1F2A24]">{job.programType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.environment}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSaveJob(job.unitId)}
                          aria-pressed={isSaved}
                          className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                            isSaved
                              ? 'bg-[#EFF6F3] border-[#0F5C48] text-[#0F5C48]'
                              : 'bg-white border-[#D6DDD9] text-[#4A5550] hover:border-[#0F5C48] hover:text-[#0F5C48]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>관심 담김</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>관심 담기</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="font-editorial text-xl font-bold text-[#141A17] mb-3">
                        {job.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#44504A] leading-relaxed mb-5">
                        {job.fitReason}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E8ECE9] space-y-4">
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                        <div>
                          <dt className="text-[#66736C] mb-0.5">주요 활동 장소</dt>
                          <dd className="font-medium text-[#141A17]">{job.location}</dd>
                        </div>
                        <div>
                          <dt className="text-[#66736C] mb-0.5">참여 대상</dt>
                          <dd className="font-medium text-[#141A17]">{job.eligibility}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-[#66736C] mb-0.5">예상 활동 시간</dt>
                          <dd className="font-medium text-[#36423C]">{job.schedule}</dd>
                        </div>
                      </dl>

                      <div className="no-print pt-3 border-t border-[#F0F2F0] flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={job.homepageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C48] hover:text-[#0B4637] whitespace-nowrap"
                        >
                          <span>천안시시니어클럽 홈페이지에서 보기</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={`tel:${CHEONAN_CLUB_INFO.mainPhone}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#55615C] hover:text-[#141A17] whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="font-mono tabular-nums">{CHEONAN_CLUB_INFO.mainPhone}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {savedInThisProfileCount > 0 && (
            <p className="no-print mt-4 text-sm text-[#0F5C48] font-medium">
              현재 이 유형에서{' '}
              <span className="font-mono tabular-nums">{savedInThisProfileCount}개</span>의 관심
              사업단을 담아두셨습니다. 상단의 ‘카카오톡·문자용 복사’ 또는 ‘결과 인쇄’를 누르면
              담은 사업단 목록과 천안시시니어클럽 연락처가 함께 정리됩니다.
            </p>
          )}
        </section>

        {/* 3. Work Rhythm & Partner Match */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="print-break-avoid lg:col-span-7 bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-medium text-[#0F5C48] mb-1">02. 추천 근무 리듬</p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#141A17] mb-6">
              오래 즐겁게 일하기 위한 환경 기준
            </h2>

            <dl className="divide-y divide-[#ECEFED] text-sm sm:text-base">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="font-medium text-[#5A6760]">잘 맞는 일정</dt>
                <dd className="sm:col-span-2 text-[#141A17]">{profile.idealRhythm.scheduleStyle}</dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="font-medium text-[#5A6760]">협업 방식</dt>
                <dd className="sm:col-span-2 text-[#141A17]">{profile.idealRhythm.teamBalance}</dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="font-medium text-[#5A6760]">활동 강도</dt>
                <dd className="sm:col-span-2 text-[#141A17]">{profile.idealRhythm.physicalLevel}</dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="font-medium text-[#5A6760]">선호 공간</dt>
                <dd className="sm:col-span-2 text-[#141A17]">
                  {profile.idealRhythm.environmentNote}
                </dd>
              </div>
            </dl>
          </div>

          <div className="print-break-avoid lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-7">
              <p className="text-sm font-medium text-[#8C4A27] mb-1.5">피하면 좋은 업무 환경</p>
              <h3 className="font-editorial text-lg font-bold text-[#141A17] mb-2.5">
                사업단 선택 전 참고해 보세요
              </h3>
              <p className="text-sm sm:text-base text-[#44504A] leading-relaxed">
                {profile.cautionNote}
              </p>
            </div>

            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#0F5C48] mb-3">환상의 동료 유형</p>
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-20 h-16 rounded-lg overflow-hidden border border-[#E2E6E3] bg-[#EAEFEA] shrink-0">
                    <ImageWithFallback
                      src={partnerProfile.image}
                      alt={partnerProfile.imageAlt}
                      fallbackTitle={partnerProfile.code}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-lg font-semibold text-[#0F5C48] block leading-tight mb-1">
                      {partnerProfile.code}
                    </span>
                    <h3 className="font-editorial text-lg font-bold text-[#141A17] leading-snug">
                      {partnerProfile.personaTitle}
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#44504A] leading-relaxed mb-4">
                  {profile.partnerReason}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onInspectType(partnerProfile.code)}
                className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C48] hover:text-[#0B4637] whitespace-nowrap"
              >
                <span>{partnerProfile.code} 유형 추천사업단 보기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 4. Direct Cheonan Senior Club Official Connection & Application Guide */}
        <section className="print-break-avoid bg-white border border-[#D4DFD9] rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#0F5C48] mb-1">
                03. {CHEONAN_CLUB_INFO.name} 공식 사이트 연동 및 신청 안내
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#141A17] mb-3">
                추천사업단 참여 상담은 천안시시니어클럽으로 바로 연결하세요
              </h2>
              <p className="text-sm sm:text-base text-[#44504A] leading-relaxed mb-5">
                사업단별 모집 시기와 선발 기준(기초연금 수급 여부, 건강보험 직장가입 여부 등)은
                천안시시니어클럽 공식 공고에 따라 달라질 수 있습니다. 아래 구비서류를 지참해
                방문하시거나 대표번호로 먼저 문의하시면 친절하게 안내받으실 수 있습니다.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#E8ECE9] pt-5">
                <div>
                  <dt className="text-[#64716A] mb-1">본관 주소</dt>
                  <dd className="font-medium text-[#141A17] flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0F5C48] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{CHEONAN_CLUB_INFO.mainAddress}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64716A] mb-1">별관 주소</dt>
                  <dd className="font-medium text-[#141A17]">{CHEONAN_CLUB_INFO.annexAddress}</dd>
                </div>
                <div>
                  <dt className="text-[#64716A] mb-1">대표 전화 · 운영 시간</dt>
                  <dd className="font-medium text-[#141A17]">
                    <span className="font-mono tabular-nums text-[#0F5C48]">
                      {CHEONAN_CLUB_INFO.mainPhone}
                    </span>{' '}
                    / {CHEONAN_CLUB_INFO.subPhone}
                    <span className="block text-xs text-[#5A6760] mt-0.5">
                      {CHEONAN_CLUB_INFO.officeHours}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64716A] mb-1">방문 신청 준비 서류</dt>
                  <dd className="font-medium text-[#141A17]">{CHEONAN_CLUB_INFO.requiredDocs}</dd>
                </div>
              </dl>
            </div>

            <div className="no-print lg:col-span-4 flex flex-col gap-3">
              <a
                href={CHEONAN_CLUB_INFO.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0F5C48] rounded-xl hover:bg-[#0B4637] transition-colors whitespace-nowrap"
              >
                <span>천안시시니어클럽 홈페이지 이동</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`tel:${CHEONAN_CLUB_INFO.mainPhone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F5C48] bg-[#EFF6F3] border border-[#C6DDD3] rounded-xl hover:bg-[#E3F0EA] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>전화 상담 ({CHEONAN_CLUB_INFO.mainPhone})</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#1F2A24] border border-[#CFD7D3] rounded-xl hover:bg-[#F3F5F4] transition-colors whitespace-nowrap"
              >
                {addressCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0F5C48]" aria-hidden="true" />
                    <span className="text-[#0F5C48]">본관 주소가 복사되었습니다</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>본관 방문 주소 복사</span>
                  </>
                )}
              </button>

              <div className="pt-2 flex items-center justify-between gap-2 text-xs font-medium text-[#4A5550]">
                <button
                  type="button"
                  onClick={onOpenPrograms}
                  className="hover:text-[#0F5C48] underline underline-offset-4 whitespace-nowrap"
                >
                  27개 전체 사업단 보기
                </button>
                <button
                  type="button"
                  onClick={onOpenDirectory}
                  className="hover:text-[#0F5C48] underline underline-offset-4 whitespace-nowrap"
                >
                  다른 16유형 보기
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
