import { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { CHEONAN_CLUB_INFO } from '../data/cheonanUnits';
import type { AppView } from '../types/mbti';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onStartQuiz: () => void;
}

export function Header({ currentView, onNavigate, onStartQuiz }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E6E3]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-[#141A17] hover:text-[#0F5C48] transition-colors whitespace-nowrap shrink-0"
        >
          천안시시니어클럽 일자리 나침반
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5550]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('quiz')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentView === 'quiz' || currentView === 'result'
                ? 'border-[#0F5C48] text-[#141A17]'
                : 'border-transparent hover:text-[#141A17] hover:border-[#C5CFCB]'
            }`}
          >
            성향 테스트
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('directory')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentView === 'directory'
                ? 'border-[#0F5C48] text-[#141A17]'
                : 'border-transparent hover:text-[#141A17] hover:border-[#C5CFCB]'
            }`}
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('programs')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentView === 'programs'
                ? 'border-[#0F5C48] text-[#141A17]'
                : 'border-transparent hover:text-[#141A17] hover:border-[#C5CFCB]'
            }`}
          >
            천안 운영사업단
          </button>
          <a
            href={CHEONAN_CLUB_INFO.homepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-1 border-b-2 border-transparent hover:text-[#0F5C48] hover:border-[#C5CFCB] transition-colors whitespace-nowrap shrink-0"
          >
            <span>시니어클럽 홈</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu button on narrow screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartQuiz();
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0F5C48] rounded-lg hover:bg-[#0B4637] transition-colors whitespace-nowrap shrink-0"
          >
            테스트 시작
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#141A17] hover:bg-[#EFF2F0] rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden border-t border-[#E2E6E3] bg-white px-5 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('quiz')}
            className="w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#141A17] hover:bg-[#F3F5F4]"
          >
            성향 테스트
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('directory')}
            className="w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#141A17] hover:bg-[#F3F5F4]"
          >
            16가지 유형 도감
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('programs')}
            className="w-full text-left py-3 px-3 rounded-lg text-base font-medium text-[#141A17] hover:bg-[#F3F5F4]"
          >
            천안시시니어클럽 운영사업단
          </button>
          <a
            href={CHEONAN_CLUB_INFO.homepageUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-between py-3 px-3 rounded-lg text-base font-medium text-[#0F5C48] hover:bg-[#EFF6F3]"
          >
            <span>천안시시니어클럽 공식 홈페이지</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
