import { useEffect, useState } from 'react';
import { DirectoryView } from './components/DirectoryView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProgramsView } from './components/ProgramsView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { MBTI_PROFILES } from './data/mbtiProfiles';
import type {
  AppView,
  MBTIPole,
  MBTITypeCode,
  TemperamentGroup,
  TestResultRecord,
  TextSizeMode,
} from './types/mbti';
import {
  calculateTestResult,
  createProfilePreviewRecord,
  loadLastResult,
  loadSavedJobIds,
  saveJobIds,
  saveLastResult,
} from './utils/scoring';

const TEXT_SIZE_KEY = 'senior_job_mbti_text_size_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [directoryGroup, setDirectoryGroup] = useState<TemperamentGroup | 'ALL'>('ALL');
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const [textSize, setTextSize] = useState<TextSizeMode>(() => {
    try {
      const saved = localStorage.getItem(TEXT_SIZE_KEY);
      return saved === 'large' ? 'large' : 'normal';
    } catch {
      return 'normal';
    }
  });

  const [lastQuizResult, setLastQuizResult] = useState<TestResultRecord | null>(() =>
    loadLastResult()
  );
  const [activeResult, setActiveResult] = useState<TestResultRecord | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => loadSavedJobIds());

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
    try {
      localStorage.setItem(TEXT_SIZE_KEY, textSize);
    } catch {
      // Ignore storage errors
    }
  }, [textSize]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView, sectionId?: string) => {
    if (view === 'quiz') {
      handleStartQuiz();
      return;
    }

    if (view === 'directory') {
      setDirectoryGroup('ALL');
    }

    setCurrentView(view);

    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      scrollToTop();
    }
  };

  const handleStartQuiz = () => {
    setQuizSessionKey((prev) => prev + 1);
    setCurrentView('quiz');
    scrollToTop();
  };

  const handleCompleteQuiz = (answers: Record<number, MBTIPole>) => {
    const computed = calculateTestResult(answers);
    setLastQuizResult(computed);
    setActiveResult(computed);
    saveLastResult(computed);
    setCurrentView('result');
    scrollToTop();
  };

  const handleOpenLastResult = () => {
    if (!lastQuizResult) return;
    setActiveResult(lastQuizResult);
    setCurrentView('result');
    scrollToTop();
  };

  const handleInspectType = (code: MBTITypeCode) => {
    if (lastQuizResult && lastQuizResult.code === code) {
      setActiveResult(lastQuizResult);
    } else {
      setActiveResult(createProfilePreviewRecord(MBTI_PROFILES[code]));
    }
    setCurrentView('result');
    scrollToTop();
  };

  const handleOpenDirectory = (group?: TemperamentGroup) => {
    setDirectoryGroup(group ?? 'ALL');
    setCurrentView('directory');
    scrollToTop();
  };

  const handleToggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) => {
      const next = prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      saveJobIds(next);
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F6] text-[#141A17]">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
      />

      <div className="flex-1">
        {currentView === 'home' && (
          <HomeView
            textSize={textSize}
            onChangeTextSize={setTextSize}
            lastResult={lastQuizResult}
            onStartQuiz={handleStartQuiz}
            onOpenLastResult={handleOpenLastResult}
            onOpenDirectory={handleOpenDirectory}
            onOpenPrograms={() => handleNavigate('programs')}
          />
        )}

        {currentView === 'quiz' && (
          <QuizView
            key={quizSessionKey}
            textSize={textSize}
            onChangeTextSize={setTextSize}
            onComplete={handleCompleteQuiz}
            onExit={() => handleNavigate('home')}
          />
        )}

        {currentView === 'result' && activeResult && (
          <ResultView
            result={activeResult}
            textSize={textSize}
            onChangeTextSize={setTextSize}
            savedJobIds={savedJobIds}
            onToggleSaveJob={handleToggleSaveJob}
            onRetakeQuiz={handleStartQuiz}
            onInspectType={handleInspectType}
            onOpenDirectory={() => handleOpenDirectory()}
            onOpenPrograms={() => handleNavigate('programs')}
          />
        )}

        {currentView === 'directory' && (
          <DirectoryView
            key={directoryGroup}
            initialGroup={directoryGroup}
            textSize={textSize}
            onChangeTextSize={setTextSize}
            onSelectType={handleInspectType}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentView === 'programs' && (
          <ProgramsView
            textSize={textSize}
            onChangeTextSize={setTextSize}
            savedJobIds={savedJobIds}
            onToggleSaveJob={handleToggleSaveJob}
            onInspectType={handleInspectType}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </div>

      <Footer onNavigate={(view) => handleNavigate(view)} />
    </div>
  );
}
