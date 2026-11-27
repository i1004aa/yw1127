import { ArrowRight, ExternalLink, History, Phone, Type } from 'lucide-react';
import { CHEONAN_BUSINESS_UNITS, CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import { APP_IMAGES, TEMPERAMENT_CLUSTERS } from '../data/jobPrograms';
import { MBTI_PROFILES } from '../data/mbtiProfiles';
import type { TemperamentGroup, TestResultRecord, TextSizeMode } from '../types/mbti';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeViewProps {
  textSize: TextSizeMode;
  onChangeTextSize: (size: TextSizeMode) => void;
  lastResult: TestResultRecord | null;
  onStartQuiz: () => void;
  onOpenLastResult: () => void;
  onOpenDirectory: (group?: TemperamentGroup) => void;
  onOpenPrograms: () => void;
}

export function HomeView({
  textSize,
  onChangeTextSize,
  lastResult,
  onStartQuiz,
  onOpenLastResult,
  onOpenDirectory,
  onOpenPrograms,
}: HomeViewProps) {
  const lastProfile = lastResult ? MBTI_PROFILES[lastResult.code] : null;

  return (
    <main>
      {/* Inline Workspace Utility Strip (Accessibility & Saved Result) */}
      <div className="border-b border-[#E5E9E6] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#4A5550]">
            <Type className="w-4 h-4 text-[#0F5C48] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[#141A17] whitespace-nowrap">글자 크기</span>
            <div
              role="group"
              aria-label="글자 크기 선택"
              className="inline-flex items-center p-0.5 bg-[#EFF2F0] rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeTextSize('normal')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  textSize === 'large'
                    ? 'bg-white text-[#141A17] shadow-xs'
                    : 'text-[#525E58] hover:text-[#141A17]'
                }`}
              >
                크게 보기
              </button>
            </div>
          </div>

          {lastProfile ? (
            <button
              type="button"
              onClick={onOpenLastResult}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F5C48] hover:text-[#0B4637] transition-colors whitespace-nowrap"
            >
              <History className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                이전 결과 다시 보기: {lastProfile.code} · {lastProfile.personaTitle}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <a
              href={CHEONAN_CLUB_INFO.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C48] hover:text-[#0B4637] transition-colors whitespace-nowrap"
            >
              <span>천안시시니어클럽 공식 홈페이지 바로가기</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Hero Section: Asymmetric 2-Column Editorial Split */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#0F5C48] mb-4">
                천안시시니어클럽 운영사업단 연계 · MBTI 성향 테스트
              </p>
              <h1 className="font-editorial text-[clamp(2rem,3.6vw,3.1rem)] font-bold text-[#141A17] leading-[1.24] tracking-tight mb-6">
                내 성향에 꼭 맞는 천안시시니어클럽 추천사업단을 찾아보세요
              </h1>
              <p className="text-base sm:text-lg text-[#414C47] leading-relaxed max-w-xl mb-8">
                12가지 생활 밀착형 질문에 답하시면 16가지 MBTI 성향을 분석해 천안시시니어클럽에서
                실제 운영하는 노인공익활동·노인역량활용·공동체사업단·취업알선형 중 가장 잘 맞는
                추천사업단 4곳을 바로 연결해 드립니다.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-white bg-[#0F5C48] rounded-xl hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>성향 테스트 시작하기</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenPrograms}
                  className="inline-flex items-center justify-center px-5 py-4 text-base font-medium text-[#1F2A24] hover:text-[#0F5C48] underline underline-offset-4 decoration-[#C0CAC5] hover:decoration-[#0F5C48] transition-colors whitespace-nowrap shrink-0"
                >
                  천안 운영사업단 전체 보기
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E2E6E3] text-sm text-[#55615C] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{CHEONAN_CLUB_INFO.name} 공식 사이트 연동</span>
              <span aria-hidden="true">·</span>
              <span>대표문의 {CHEONAN_CLUB_INFO.mainPhone}</span>
              <span aria-hidden="true">·</span>
              <span>결과 복사 및 인쇄 지원</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#E2E6E3] bg-[#EAEFEA]">
              <ImageWithFallback
                src={APP_IMAGES.heroCafeMentor}
                alt="시니어 바리스타가 밝은 커뮤니티 카페에서 드립 커피를 정성껏 내리는 모습"
                fallbackTitle="천안시시니어클럽 시니어 일자리"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#E2E6E3] bg-white rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6E3]">
          <div className="p-6">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#141A17] mb-1">
              12문항
            </p>
            <p className="text-sm text-[#525E58]">일상 성향 테스트 · 약 3분</p>
          </div>
          <div className="p-6">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#141A17] mb-1">
              16유형
            </p>
            <p className="text-sm text-[#525E58]">시니어 맞춤형 MBTI 분석</p>
          </div>
          <div className="p-6">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#141A17] mb-1">
              {CHEONAN_BUSINESS_UNITS.length}개
            </p>
            <p className="text-sm text-[#525E58]">천안시시니어클럽 운영사업단</p>
          </div>
          <div className="p-6">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#141A17] mb-1">
              4대 사업
            </p>
            <p className="text-sm text-[#525E58]">공익·역량활용·공동체·취업알선</p>
          </div>
        </div>
      </section>

      {/* Section 01: 4 Temperament Career Clusters */}
      <section className="border-t border-[#E2E6E3] bg-white py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C48] mb-2">
                01. 성향별 천안시시니어클럽 추천사업단
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141A17] tracking-tight">
                같은 일자리라도 내 성향에 맞는 사업단에서 일하면 하루가 즐겁습니다
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenDirectory()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C48] hover:text-[#0B4637] whitespace-nowrap shrink-0"
            >
              <span>전체 16가지 유형 보기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TEMPERAMENT_CLUSTERS.map((cluster) => (
              <article
                key={cluster.group}
                className="group border border-[#E2E6E3] rounded-2xl overflow-hidden bg-[#FAFBF9] flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAEFEA]">
                  <ImageWithFallback
                    src={cluster.image}
                    alt={cluster.imageAlt}
                    fallbackTitle={cluster.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#55615C] mb-2">
                      {cluster.codeHint}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#141A17] mb-2">
                      {cluster.title}
                    </h3>
                    <p className="text-sm font-medium text-[#0F5C48] mb-3">{cluster.subtitle}</p>
                    <p className="text-sm sm:text-base text-[#44504A] leading-relaxed mb-5">
                      {cluster.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E9E6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-[#55615C]">{cluster.representativeJobs}</p>
                    <button
                      type="button"
                      onClick={() => onOpenDirectory(cluster.group)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C48] hover:text-[#0B4637] whitespace-nowrap shrink-0"
                    >
                      <span>해당 유형 보기</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: How It Works & Official Cheonan Senior Club Connection */}
      <section id="how-it-works" className="border-t border-[#E2E6E3] bg-[#F6F7F6] py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#0F5C48] mb-2">02. 검사 및 신청 연계 안내</p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141A17] tracking-tight mb-3">
              성향 확인부터 천안시시니어클럽 사업단 상담까지 세 단계로 이어집니다
            </h2>
            <p className="text-base text-[#4A5550]">
              정답이 있는 시험이 아닙니다. 평소 생활에서 더 편안한 선택지를 고르시면 어울리는 실제 사업단을 추천해 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-7">
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F5C48] mb-3">01</p>
              <h3 className="font-editorial text-xl font-bold text-[#141A17] mb-2.5">
                12가지 생활 성향 선택
              </h3>
              <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                사람과 어울리는 방식, 업무 학습 스타일, 소통 기준, 선호하는 일정에 대해 A와 B 중 하나를 고릅니다.
              </p>
            </div>

            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-7">
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F5C48] mb-3">02</p>
              <h3 className="font-editorial text-xl font-bold text-[#141A17] mb-2.5">
                MBTI 맞춤 추천사업단 확인
              </h3>
              <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                천안시시니어클럽 27개 운영사업단 중 내 성향에 꼭 맞는 추천사업단 4곳과 참여 자격·활동 장소를 확인합니다.
              </p>
            </div>

            <div className="bg-white border border-[#E2E6E3] rounded-2xl p-7">
              <p className="font-mono tabular-nums text-sm font-semibold text-[#0F5C48] mb-3">03</p>
              <h3 className="font-editorial text-xl font-bold text-[#141A17] mb-2.5">
                공식 홈페이지 확인 및 방문 접수
              </h3>
              <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                결과표를 인쇄하거나 휴대폰에 복사해 두고, 천안시시니어클럽 홈페이지 공고 확인 후 구비서류를 지참해 방문 상담합니다.
              </p>
            </div>
          </div>

          {/* Official Cheonan Senior Club Linked Info Card */}
          <div className="bg-white border border-[#D8E0DC] rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#0F5C48]">
                연계 기관 안내 · {CHEONAN_CLUB_INFO.name}
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#141A17]">
                공식 홈페이지에서 최신 모집 공고와 사업단 소식을 바로 확인하세요
              </h3>
              <dl className="pt-2 space-y-1.5 text-sm text-[#4A5550]">
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="font-medium text-[#141A17] sm:w-20 shrink-0">본관 위치</dt>
                  <dd>{CHEONAN_CLUB_INFO.mainAddress}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="font-medium text-[#141A17] sm:w-20 shrink-0">상담 시간</dt>
                  <dd>{CHEONAN_CLUB_INFO.officeHours}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="font-medium text-[#141A17] sm:w-20 shrink-0">준비 서류</dt>
                  <dd>{CHEONAN_CLUB_INFO.requiredDocs}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3 shrink-0 min-w-[230px]">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#0F5C48] rounded-xl hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
              >
                <span>성향 테스트 시작하기</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <a
                href={CHEONAN_CLUB_INFO.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F5C48] bg-[#EFF6F3] border border-[#C6DDD3] rounded-xl hover:bg-[#E3F0EA] transition-colors whitespace-nowrap shrink-0"
              >
                <span>천안시시니어클럽 홈페이지</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${CHEONAN_CLUB_INFO.mainPhone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1F2A24] border border-[#CFD7D3] rounded-xl hover:bg-[#F3F5F4] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#0F5C48]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CHEONAN_CLUB_INFO.mainPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
