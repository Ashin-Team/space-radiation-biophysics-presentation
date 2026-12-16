import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { DeckShell } from './components/DeckShell';
import { SLIDES } from './data/slides';
import { Slide01Threshold } from './slides/Slide01Threshold';
import { Slide02Deposition } from './slides/Slide02Deposition';
import { Slide04Coordinates } from './slides/Slide04Coordinates';
import { Slide06TwoRoutes } from './slides/Slide06TwoRoutes';
import { Slide08SignalNotLesion } from './slides/Slide08SignalNotLesion';
import { Slide09ArchivePlate } from './slides/Slide09ArchivePlate';
import { Slide10KineticScore } from './slides/Slide10KineticScore';
import { Slide11FateBranch } from './slides/Slide11FateBranch';
import { Slide12ChromosomeEvidence } from './slides/Slide12ChromosomeEvidence';
import { Slide13LivingPause } from './slides/Slide13LivingPause';
import { Slide14GateP53 } from './slides/Slide14GateP53';
import { Slide15SecondLockP16 } from './slides/Slide15SecondLockP16';
import { Slide16CellAnatomy } from './slides/Slide16CellAnatomy';
import { Slide17CountingField } from './slides/Slide17CountingField';
import { Slide18ExperimentMatrix } from './slides/Slide18ExperimentMatrix';
import { Slide19UnmodeledBiology } from './slides/Slide19UnmodeledBiology';
import { Slide20ResearchQuestion } from './slides/Slide20ResearchQuestion';
import { Slide21DimensionalWorkbench } from './slides/Slide21DimensionalWorkbench';
import { Slide22ConservedCounts } from './slides/Slide22ConservedCounts';
import { Slide23TwoTempo } from './slides/Slide23TwoTempo';
import { Slide24ProvenanceBench } from './slides/Slide24ProvenanceBench';
import { Slide25IntegralTheater } from './slides/Slide25IntegralTheater';
import { Slide26ResponseHinge } from './slides/Slide26ResponseHinge';
import { Slide27CommonCalibration } from './slides/Slide27CommonCalibration';
import { Slide28E01DoseAtlas } from './slides/Slide28E01DoseAtlas';
import { Slide29E02EqualDose } from './slides/Slide29E02EqualDose';
import { Slide30E03Counterfactual } from './slides/Slide30E03Counterfactual';
import { Slide31E04LeverArm } from './slides/Slide31E04LeverArm';
import { Slide32E05ResidualStage } from './slides/Slide32E05ResidualStage';
import { Slide33ClosingProof } from './slides/Slide33ClosingProof';
import type { SlideProps } from './slides/types';

// Lazy-load the three Three.js scenes so non-3D slides bundle cleanly without WebGL overhead
const Slide03Orbital = lazy(() =>
  import('./slides/Slide03Orbital').then((m) => ({ default: m.Slide03Orbital }))
);
const Slide05DnaLanguage = lazy(() =>
  import('./slides/Slide05DnaLanguage').then((m) => ({ default: m.Slide05DnaLanguage }))
);
const Slide07TrackCluster = lazy(() =>
  import('./slides/Slide07TrackCluster').then((m) => ({ default: m.Slide07TrackCluster }))
);

const SLIDE_COMPONENTS: Record<number, ComponentType<SlideProps>> = {
  1: Slide01Threshold,
  2: Slide02Deposition,
  3: Slide03Orbital,
  4: Slide04Coordinates,
  5: Slide05DnaLanguage,
  6: Slide06TwoRoutes,
  7: Slide07TrackCluster,
  8: Slide08SignalNotLesion,
  9: Slide09ArchivePlate,
  10: Slide10KineticScore,
  11: Slide11FateBranch,
  12: Slide12ChromosomeEvidence,
  13: Slide13LivingPause,
  14: Slide14GateP53,
  15: Slide15SecondLockP16,
  16: Slide16CellAnatomy,
  17: Slide17CountingField,
  18: Slide18ExperimentMatrix,
  19: Slide19UnmodeledBiology,
  20: Slide20ResearchQuestion,
  21: Slide21DimensionalWorkbench,
  22: Slide22ConservedCounts,
  23: Slide23TwoTempo,
  24: Slide24ProvenanceBench,
  25: Slide25IntegralTheater,
  26: Slide26ResponseHinge,
  27: Slide27CommonCalibration,
  28: Slide28E01DoseAtlas,
  29: Slide29E02EqualDose,
  30: Slide30E03Counterfactual,
  31: Slide31E04LeverArm,
  32: Slide32E05ResidualStage,
  33: Slide33ClosingProof,
};

function parseSlideIndexFromHash(hash: string): number | null {
  const m = hash.match(/^#\/slide\/(\d{1,2})\/?$/);
  if (!m) return null;
  const num = Number(m[1]);
  if (num >= 1 && num <= SLIDES.length) return num;
  return null;
}

export function App() {
  const [slideIndex, setSlideIndex] = useState<number>(() => {
    const fromHash = parseSlideIndexFromHash(window.location.hash);
    if (fromHash !== null) return fromHash;
    return 1;
  });
  const [cue, setCue] = useState<number>(0);
  const [resetToken, setResetToken] = useState<number>(0);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('trace_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    try {
      return localStorage.getItem('trace_reduced_motion') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    // Preload 3D scene chunks in idle background so stepping into 03, 05, 07 never flashes a loader
    const preload = () => {
      void import('./slides/Slide03Orbital');
      void import('./slides/Slide05DnaLanguage');
      void import('./slides/Slide07TrackCluster');
    };
    const timer = window.setTimeout(preload, 50);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('trace_theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    try {
      localStorage.setItem('trace_reduced_motion', String(reducedMotion));
    } catch {
      // ignore storage failure
    }
  }, [reducedMotion]);

  // Keep hash synchronized with slideIndex; explicit hash always wins on hashchange
  useEffect(() => {
    const expected = `#/slide/${String(slideIndex).padStart(2, '0')}`;
    if (window.location.hash !== expected) {
      window.location.hash = expected;
    }
  }, [slideIndex]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseSlideIndexFromHash(window.location.hash);
      if (parsed !== null) {
        setSlideIndex(parsed);
        setCue(0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goToSlide = useCallback((idx: number, initialCue = 0) => {
    const clampedIdx = Math.max(1, Math.min(SLIDES.length, idx));
    const slideMeta = SLIDES[clampedIdx - 1];
    const clampedCue = Math.max(0, Math.min(slideMeta.cueCount, initialCue));
    setSlideIndex(clampedIdx);
    setCue(clampedCue);
  }, []);

  const resetCurrentSlide = useCallback(() => {
    setCue(0);
    setResetToken((n) => n + 1);
  }, []);

  const slideMeta = SLIDES[slideIndex - 1];
  const SlideComponent = SLIDE_COMPONENTS[slideIndex];

  return (
    <DeckShell
      slide={slideMeta}
      cue={cue}
      resetToken={resetToken}
      theme={theme}
      reducedMotion={reducedMotion}
      onSetCue={(nextCue) => setCue(Math.max(0, Math.min(slideMeta.cueCount, nextCue)))}
      onGoToSlide={goToSlide}
      onResetSlide={resetCurrentSlide}
      onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      onToggleReducedMotion={() => setReducedMotion((r) => !r)}
    >
      <Suspense
        fallback={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--ink-2)', fontSize: '22px' }}>
            در حال آماده‌سازی صحنه...
          </div>
        }
      >
        <SlideComponent
          key={slideMeta.id}
          cue={cue}
          reducedMotion={reducedMotion}
          resetToken={resetToken}
          theme={theme}
          onSetCue={(nextCue) => setCue(Math.max(0, Math.min(slideMeta.cueCount, nextCue)))}
          onGoToSlide={goToSlide}
        />
      </Suspense>
    </DeckShell>
  );
}
