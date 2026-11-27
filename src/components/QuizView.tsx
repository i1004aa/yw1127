import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Type } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QUIZ_QUESTIONS } from '../data/questions';
import type { MBTIPole, TextSizeMode } from '../types/mbti';

interface QuizViewProps {
  textSize: TextSizeMode;
  onChangeTextSize: (size: TextSizeMode) => void;
  onComplete: (answers: Record<number, MBTIPole>) => void;
  onExit: () => void;
}

export function QuizView({
  textSize,
  onChangeTextSize,
  onComplete,
  onExit,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, MBTIPole>>({});
  const [direction, setDirection] = useState<1 | -1>(1);
  const advanceTimerRef = useRef<number | null>(null);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedPole = answers[question.id];
  const answeredCount = Object.keys(answers).length;
  const progressRatio = (currentIndex + 1) / totalQuestions;

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const handleSelect = (pole: MBTIPole) => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }

    const updatedAnswers = {
      ...answers,
      [question.id]: pole,
    };
    setAnswers(updatedAnswers);

    advanceTimerRef.current = window.setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setDirection(1);
        setCurrentIndex((prev) => prev + 1);
      } else {
        onComplete(updatedAnswers);
      }
    }, 220);
  };

  const handlePrev = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!selectedPole) return;
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    if (currentIndex < totalQuestions - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleReset = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    setAnswers({});
    setDirection(-1);
    setCurrentIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key === '1') {
        handleSelect(question.choices[0].pole);
      } else if (event.key === '2') {
        handleSelect(question.choices[1].pole);
      } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F7F6] pb-16">
      {/* Inline Workspace Control Strip */}
      <div className="bg-white border-b border-[#E2E6E3]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5550] hover:text-[#141A17] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>홈으로 돌아가기</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-[#4A5550]">
              <Type className="w-4 h-4 text-[#0F5C48] shrink-0" aria-hidden="true" />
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
                  크게
                </button>
              </div>
            </div>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55615C] hover:text-[#141A17] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>처음부터 다시</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Quiz Stage */}
      <section className="max-w-[920px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-baseline justify-between gap-4 mb-3">
            <p className="text-sm font-medium text-[#0F5C48]">
              {question.axisLabel}
              <span className="mx-2 text-[#B8C2BD]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#525E58]">{question.situation}</span>
            </p>
            <p className="font-mono tabular-nums text-base font-semibold text-[#141A17] shrink-0">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
            </p>
          </div>

          <div
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label="성향 테스트 진행률"
            className="w-full h-2 bg-[#E3E8E5] rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-[#0F5C48] origin-left transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: direction * 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-[#E2E6E3] rounded-2xl p-6 sm:p-10"
          >
            <h1 className="font-editorial text-2xl sm:text-[1.85rem] font-bold text-[#141A17] leading-snug mb-8">
              {question.question}
            </h1>

            <div className="flex flex-col gap-4" role="radiogroup" aria-label={question.question}>
              {question.choices.map((choice, idx) => {
                const isSelected = selectedPole === choice.pole;
                return (
                  <button
                    key={choice.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelect(choice.pole)}
                    className={`w-full text-left p-5 sm:p-6 rounded-xl border transition-all duration-150 flex items-start gap-4 sm:gap-5 ${
                      isSelected
                        ? 'border-[#0F5C48] bg-[#EFF6F3] ring-1 ring-[#0F5C48]'
                        : 'border-[#DCE2DF] bg-[#FCFDFC] hover:border-[#0F5C48]/60 hover:bg-[#F6FAF8]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center font-mono text-sm font-semibold shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#0F5C48] text-white'
                          : 'bg-[#EEF2F0] text-[#2F3B35]'
                      }`}
                    >
                      {isSelected ? <Check className="w-4 h-4" aria-hidden="true" /> : choice.label}
                    </span>

                    <span className="flex-1 min-w-0">
                      <span className="block text-base sm:text-lg font-semibold text-[#141A17] leading-snug mb-1.5">
                        {choice.text}
                      </span>
                      <span className="block text-sm sm:text-base text-[#4F5B55] leading-relaxed">
                        {choice.detail}
                      </span>
                    </span>

                    <span className="hidden sm:inline-block font-mono text-xs text-[#8A9690] pt-1 shrink-0">
                      키 {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Step Controls */}
            <div className="mt-8 pt-6 border-t border-[#E9EDEA] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#D4DCD8] text-[#28332D] hover:bg-[#F3F5F4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>이전 문항</span>
              </button>

              <p className="text-xs sm:text-sm text-[#5E6B64]">
                선택하시면 다음 질문으로 자동 이동합니다
              </p>

              <button
                type="button"
                onClick={handleNext}
                disabled={!selectedPole}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5C48] text-white hover:bg-[#0B4637] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                <span>{currentIndex === totalQuestions - 1 ? '결과 보기' : '다음 문항'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick Question Stepper for Review */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="문항 이동">
          {QUIZ_QUESTIONS.map((item, idx) => {
            const isAnswered = Boolean(answers[item.id]);
            const isCurrent = idx === currentIndex;
            const canJump = isAnswered || idx <= answeredCount;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!canJump}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`${idx + 1}번 문항${isAnswered ? ' (응답 완료)' : ''}`}
                className={`w-9 h-9 rounded-lg font-mono tabular-nums text-xs font-semibold transition-colors ${
                  isCurrent
                    ? 'bg-[#0F5C48] text-white'
                    : isAnswered
                      ? 'bg-white border border-[#BBD0C6] text-[#0F5C48] hover:bg-[#EFF6F3]'
                      : 'bg-[#EAEFEA] text-[#8E9B94] cursor-not-allowed'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
