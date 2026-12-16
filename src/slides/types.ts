export interface SlideProps {
  cue: number;
  reducedMotion: boolean;
  resetToken: number;
  theme: 'dark' | 'light';
  onSetCue: (cue: number) => void;
  onGoToSlide: (index: number, initialCue?: number) => void;
}
