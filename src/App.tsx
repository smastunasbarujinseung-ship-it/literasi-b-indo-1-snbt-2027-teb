import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverPage } from './components/CoverPage';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ImageZoomModal } from './components/ImageZoomModal';
import { ResultsPage } from './components/ResultsPage';
import {
  GROUP_MOTIVATIONS,
  RESULTS_MOTIVATION,
  REVIEW_MOTIVATION_SUFFIXES,
} from './data/motivations';
import { STIMULUS_GROUPS } from './data/questions';
import { AppScreen, OptionKey, PersistedProgress, StimulusImage } from './types/exam';
import { countAnswered, createInitialProgress, TRYOUT_DURATION_SECONDS } from './utils/format';
import { evaluateTryOutIRT } from './utils/irt';
import { narrator } from './utils/speech';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';

function resolveInitialScreen(): AppScreen {
  if (typeof window === 'undefined') return 'cover';
  const params = new URLSearchParams(window.location.search);
  const auto = params.get('autostart');
  if (auto === 'tryout') return 'tryout';
  if (auto === '1') return 'latihan';
  return 'cover';
}

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>(() => resolveInitialScreen());
  const [openPembahasanIds, setOpenPembahasanIds] = useState<number[]>([]);
  const [zoomImage, setZoomImage] = useState<StimulusImage | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isFinishModalOpen, setIsFinishModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync progress to localStorage whenever state updates
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to Fullscreen API changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Ensure narrator stops whenever changing screen
  useEffect(() => {
    narrator.stop();
  }, [screen]);

  // If started directly via ?autostart=tryout, mark tryoutStarted
  useEffect(() => {
    if (screen === 'tryout' && !progress.tryoutStarted && !progress.tryoutCompleted) {
      setProgress((prev) => ({
        ...prev,
        tryoutStarted: true,
      }));
    }
  }, [screen, progress.tryoutStarted, progress.tryoutCompleted]);

  // Countdown timer strictly in active Try Out mode
  useEffect(() => {
    if (screen !== 'tryout' || progress.tryoutCompleted) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutCompleted) return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          return {
            ...prev,
            tryoutRemainingSeconds: 0,
            tryoutCompleted: true,
            tryoutSubmittedAt: new Date().toISOString(),
          };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, progress.tryoutCompleted]);

  // Auto-transition to Results when timer reaches zero
  useEffect(() => {
    if (screen === 'tryout' && progress.tryoutCompleted && progress.tryoutRemainingSeconds === 0) {
      setIsFinishModalOpen(false);
      setScreen('results');
    }
  }, [screen, progress.tryoutCompleted, progress.tryoutRemainingSeconds]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if Fullscreen API is blocked by browser sandbox
    }
  }, []);

  const handleRateChange = useCallback((rate: number) => {
    setProgress((prev) => ({ ...prev, speechRate: rate }));
  }, []);

  const handleStartLatihan = () => {
    setScreen('latihan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryout = () => {
    setOpenPembahasanIds([]);
    setProgress((prev) => {
      if (prev.tryoutCompleted) {
        // Fresh retake if previous tryout was already finished
        return {
          ...prev,
          tryoutAnswers: {},
          tryoutFlagged: [],
          tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
          tryoutStarted: true,
          tryoutCompleted: false,
          tryoutSubmittedAt: null,
          lastGroupIndexTryout: 0,
        };
      }
      return {
        ...prev,
        tryoutStarted: true,
      };
    });
    setScreen('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeTryout = () => {
    narrator.stop();
    setOpenPembahasanIds([]);
    setProgress((prev) => ({
      ...prev,
      tryoutAnswers: {},
      tryoutFlagged: [],
      tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
      tryoutStarted: true,
      tryoutCompleted: false,
      tryoutSubmittedAt: null,
      lastGroupIndexTryout: 0,
    }));
    setScreen('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishTryoutConfirm = () => {
    narrator.stop();
    setIsFinishModalOpen(false);
    setProgress((prev) => ({
      ...prev,
      tryoutCompleted: true,
      tryoutSubmittedAt: new Date().toISOString(),
    }));
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    narrator.stop();
    clearProgress();
    setProgress(createInitialProgress());
    setOpenPembahasanIds([]);
    setZoomImage(null);
    setIsResetModalOpen(false);
    setIsFinishModalOpen(false);
    setScreen('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeGroupIndex =
    screen === 'latihan' ? progress.lastGroupIndexLatihan : progress.lastGroupIndexTryout;
  const activeGroup = STIMULUS_GROUPS[activeGroupIndex] || STIMULUS_GROUPS[0];

  const handleChangeGroup = (index: number) => {
    narrator.stop();
    const clamped = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, index));
    setProgress((prev) =>
      screen === 'latihan'
        ? { ...prev, lastGroupIndexLatihan: clamped }
        : { ...prev, lastGroupIndexTryout: clamped }
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (groupIndex: number, questionNumber: number) => {
    narrator.stop();
    setProgress((prev) =>
      screen === 'latihan'
        ? { ...prev, lastGroupIndexLatihan: groupIndex }
        : { ...prev, lastGroupIndexTryout: groupIndex }
    );
    window.setTimeout(() => {
      const el = document.getElementById(`soal-${questionNumber}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleSelectOption = (questionNumber: number, option: OptionKey) => {
    if (screen === 'latihan') {
      setProgress((prev) => ({
        ...prev,
        latihanAnswers: {
          ...prev.latihanAnswers,
          [questionNumber]: option,
        },
      }));
    } else if (screen === 'tryout') {
      setProgress((prev) => ({
        ...prev,
        tryoutAnswers: {
          ...prev.tryoutAnswers,
          [questionNumber]: option,
        },
      }));
    }
  };

  const handleToggleFlag = (questionNumber: number) => {
    setProgress((prev) => {
      const exists = prev.tryoutFlagged.includes(questionNumber);
      return {
        ...prev,
        tryoutFlagged: exists
          ? prev.tryoutFlagged.filter((n) => n !== questionNumber)
          : [...prev.tryoutFlagged, questionNumber],
      };
    });
  };

  const handleTogglePembahasan = (questionNumber: number) => {
    setOpenPembahasanIds((prev) =>
      prev.includes(questionNumber)
        ? prev.filter((id) => id !== questionNumber)
        : [...prev, questionNumber]
    );
  };

  const irtResult = useMemo(
    () => evaluateTryOutIRT(STIMULUS_GROUPS, progress.tryoutAnswers),
    [progress.tryoutAnswers]
  );

  // Slide-specific unique motivational quotes
  const { headerMotivation, footerMotivation } = useMemo(() => {
    if (screen === 'results') {
      return {
        headerMotivation: RESULTS_MOTIVATION.header,
        footerMotivation: RESULTS_MOTIVATION.footer,
      };
    }
    const base = GROUP_MOTIVATIONS[activeGroup.id] || GROUP_MOTIVATIONS['teks-1'];
    if (screen === 'review') {
      return {
        headerMotivation: REVIEW_MOTIVATION_SUFFIXES[activeGroup.id] || base.header,
        footerMotivation: base.footer,
      };
    }
    return {
      headerMotivation: base.header,
      footerMotivation: base.footer,
    };
  }, [screen, activeGroup.id]);

  const tryoutAnswered = countAnswered(progress.tryoutAnswers);

  if (screen === 'cover') {
    return (
      <>
        <CoverPage
          latihanAnsweredCount={countAnswered(progress.latihanAnswers)}
          tryoutCompleted={progress.tryoutCompleted}
          tryoutStarted={progress.tryoutStarted}
          isFullscreen={isFullscreen}
          onStartLatihan={handleStartLatihan}
          onStartTryout={handleStartTryout}
          onViewResults={() => setScreen('results')}
          onToggleFullscreen={handleToggleFullscreen}
          onRequestReset={() => setIsResetModalOpen(true)}
        />
        <ConfirmModal
          isOpen={isResetModalOpen}
          title="Reset Seluruh Progres?"
          message="Apakah Anda yakin ingin menghapus seluruh progres dan memulai dari awal?"
          confirmLabel="YA, RESET SEKARANG"
          cancelLabel="BATAL"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setIsResetModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FC] text-[#0F172A]">
      <AppHeader
        screen={screen}
        headerMotivation={headerMotivation}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onGoHome={() => setScreen('cover')}
        onRequestReset={() => setIsResetModalOpen(true)}
        remainingSeconds={screen === 'tryout' ? progress.tryoutRemainingSeconds : undefined}
      />

      {screen === 'results' ? (
        <ResultsPage
          result={irtResult}
          onViewPembahasan={() => {
            setOpenPembahasanIds(STIMULUS_GROUPS.flatMap((g) => g.questions.map((q) => q.number)));
            setProgress((prev) => ({ ...prev, lastGroupIndexTryout: 0 }));
            setScreen('review');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRetakeTryout={handleRetakeTryout}
          onGoHome={() => setScreen('cover')}
        />
      ) : (
        <ExamWorkspace
          groups={STIMULUS_GROUPS}
          currentGroupIndex={activeGroupIndex}
          mode={screen}
          answers={screen === 'latihan' ? progress.latihanAnswers : progress.tryoutAnswers}
          flagged={progress.tryoutFlagged}
          openPembahasanIds={openPembahasanIds}
          speechRate={progress.speechRate}
          onChangeGroup={handleChangeGroup}
          onJumpToQuestion={handleJumpToQuestion}
          onSelectOption={handleSelectOption}
          onToggleFlag={handleToggleFlag}
          onTogglePembahasan={handleTogglePembahasan}
          onRateChange={handleRateChange}
          onZoomImage={setZoomImage}
          onRequestFinishTryout={() => setIsFinishModalOpen(true)}
          onBackToResults={() => setScreen('results')}
        />
      )}

      <AppFooter motivation={footerMotivation} />

      <ImageZoomModal image={zoomImage} onClose={() => setZoomImage(null)} />

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Seluruh Progres?"
        message="Apakah Anda yakin ingin menghapus seluruh progres dan memulai dari awal?"
        confirmLabel="YA, RESET SEKARANG"
        cancelLabel="BATAL"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      />

      <ConfirmModal
        isOpen={isFinishModalOpen}
        title="Akhiri Sesi Try Out?"
        message={`Kamu sudah menjawab ${tryoutAnswered} dari 30 soal${
          tryoutAnswered < 30 ? ` (${30 - tryoutAnswered} soal belum dijawab)` : ''
        }. Setelah diakhiri, jawaban dikunci dan Estimasi Skor Simulasi IRT akan dihitung.`}
        confirmLabel="YA, AKHIRI & LIHAT SKOR"
        cancelLabel="LANJUT MENGERJAKAN"
        variant="primary"
        onConfirm={handleFinishTryoutConfirm}
        onCancel={() => setIsFinishModalOpen(false)}
      />
    </div>
  );
}
