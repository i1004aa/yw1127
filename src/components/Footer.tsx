import { ExternalLink } from 'lucide-react';
import { CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import type { AppView } from '../types/mbti';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E2E6E3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-editorial text-base font-bold text-[#141A17]">
            시니어 일자리 나침반 · {CHEONAN_CLUB_INFO.name} 운영사업단 연계
          </p>
          <p className="text-xs sm:text-sm text-[#5A6760] max-w-2xl">
            {CHEONAN_CLUB_INFO.mainAddress} · 대표전화 {CHEONAN_CLUB_INFO.mainPhone} (평일 09:00~17:00).
            본 성향 테스트는 사업단 선택을 돕기 위한 참고 안내이며, 실제 모집 일정과 참여 자격은 천안시시니어클럽 공식 홈페이지 공고를 확인해 주세요.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4A5550] shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hover:text-[#0F5C48] transition-colors whitespace-nowrap"
          >
            성향 테스트
          </button>
          <button
            type="button"
            onClick={() => onNavigate('directory')}
            className="hover:text-[#0F5C48] transition-colors whitespace-nowrap"
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => onNavigate('programs')}
            className="hover:text-[#0F5C48] transition-colors whitespace-nowrap"
          >
            천안 운영사업단
          </button>
          <a
            href={CHEONAN_CLUB_INFO.homepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#0F5C48] hover:text-[#0B4637] transition-colors whitespace-nowrap"
          >
            <span>천안시시니어클럽 홈페이지</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
