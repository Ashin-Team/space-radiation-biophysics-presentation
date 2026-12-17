import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide04Coordinates(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '6px' }}>
        <EpistemicTag kind="educational-schematic" detail="تفکیک کمیت‌های فیزیکی پرتو" />
        <h1 className="slide-title">انرژی، دوز و <Bdi>LET</Bdi> یک کمیت نیستند</h1>
      </div>

      {/* Calibrated measurement plate */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 1740 420"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="لوح اندازه‌گیری برای انرژی جنبشی، دوز جذب‌شده و انتقال خطی انرژی"
            className="anim-stagger-1"
          >
          {/* Incident ion energy reservoir (E) */}
          <g>
            <rect x="60" y="90" width="290" height="136" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <SvgTextFa x="205" y="142" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              انرژی جنبشی ذره (<SvgLtr>E</SvgLtr>)
            </SvgTextFa>
            <SvgTextLtr x="205" y="186" fill="var(--ink)" fontSize="26" fontWeight="700" textAnchor="middle">
              MeV/u
            </SvgTextLtr>
            <line x1="350" y1="158" x2="470" y2="158" stroke="var(--sand)" strokeWidth="4" pathLength={100} className="anim-draw" />
            <polygon points="484,158 462,148 462,168" fill="var(--sand)" />
          </g>

          {/* Target volume of mass m (D = E_abs / m_target) */}
          <g>
            <rect
              x="485"
              y="46"
              width="860"
              height="242"
              fill="var(--surface)"
              stroke="var(--rule-strong)"
              strokeWidth="2"
            />
            <SvgTextFa x="1315" y="92" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="start">
              حجم هدف با جرم{' '}
              <SvgLtr fontFamily="var(--font-mono)">
                m<tspan dy="4" fontSize="17">target</tspan>
                <tspan dy="-4" fontSize="24">{' '}</tspan>
              </SvgLtr>
            </SvgTextFa>
            {/* Particle track through target */}
            <line x1="485" y1="158" x2="1520" y2="158" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="8 4" className="anim-track-flow" />
            {/* Local deposition marks */}
            {[560, 620, 690, 745, 790, 820, 865, 930, 995, 1080, 1170, 1255].map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={158 + ((idx % 3) - 1) * 26}
                r="7"
                fill={idx >= 4 && idx <= 6 ? 'var(--sand)' : 'var(--sage)'}
                className="anim-pulse"
              />
            ))}
            <SvgTextFa x="915" y="264" fill="var(--ink)" fontSize="25" fontWeight="700" textAnchor="middle">
              دوز جذب‌شده:{' '}
              <SvgLtr>
                D = E<tspan dy="4" fontSize="17">abs</tspan>
                <tspan dy="-4"> / m</tspan>
                <tspan dy="4" fontSize="17">target</tspan>
                <tspan dy="-4">{' (Gy = J/kg)'}</tspan>
              </SvgLtr>
            </SvgTextFa>
          </g>

          {/* Local path-length ruler Δx (LET) */}
          <g>
            <rect
              x="715"
              y="104"
              width="210"
              height="108"
              fill="var(--sand-soft)"
              stroke="var(--sand)"
              strokeWidth="2.4"
            />
            <line x1="715" y1="324" x2="925" y2="324" stroke="var(--sand)" strokeWidth="2.5" />
            <line x1="715" y1="310" x2="715" y2="338" stroke="var(--sand)" strokeWidth="2.5" />
            <line x1="925" y1="310" x2="925" y2="338" stroke="var(--sand)" strokeWidth="2.5" />
            <SvgTextFa x="820" y="368" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="middle">
              بازه مسیر <SvgLtr>Δx</SvgLtr> ← انتقال خطی انرژی: <SvgLtr>LET ≈ −dE/dx (keV/µm)</SvgLtr>
            </SvgTextFa>
          </g>
          </svg>
        </div>

        {/* Bottom comparison: same dose, different spatial distribution */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '24px',
            alignItems: 'center',
            borderTop: '1px solid var(--rule-quiet)',
            paddingTop: '16px',
          }}
          className="slide-grid-3col anim-stagger-2"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg viewBox="0 0 180 80" width="180" height="80" aria-hidden="true">
              <rect x="4" y="4" width="172" height="72" fill="var(--surface)" stroke="var(--sage)" strokeWidth="1.5" />
              {[
                [26, 22], [58, 56], [85, 24], [116, 52], [148, 28], [44, 42], [102, 46], [138, 60],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" fill="var(--sage)" />
              ))}
            </svg>
            <div>
              <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sage)' }}>۸ رویداد پراکنده</div>
              <div style={{ fontSize: '18px', color: 'var(--ink-2)' }}>دوز یکسان در حجم برابر</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg viewBox="0 0 180 80" width="180" height="80" aria-hidden="true">
              <rect x="4" y="4" width="172" height="72" fill="var(--surface)" stroke="var(--sand)" strokeWidth="1.5" />
              <line x1="16" y1="40" x2="164" y2="40" stroke="var(--sand)" strokeWidth="1.5" strokeDasharray="3 3" />
              {[
                [66, 36], [76, 44], [84, 38], [92, 43], [101, 37], [109, 44], [117, 39], [125, 42],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" fill="var(--sand)" />
              ))}
            </svg>
            <div>
              <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>۸ رویداد متمرکز</div>
              <div style={{ fontSize: '18px', color: 'var(--ink-2)' }}>دوز یکسان، توزیع انرژی متفاوت</div>
            </div>
          </div>

          <div style={{ textAlign: 'left' }}>
            <MathBlock
              tex={String.raw`D = \frac{E_{\mathrm{abs}}}{m_{\mathrm{target}}},\qquad L \simeq -\frac{dE}{dx}`}
              display
              size="md"
            />
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-3">
        دوز جذب‌شده (<Bdi>Gy</Bdi>) ورودی مستقل مدل است و از <Bdi>LET</Bdi> به‌تنهایی به دست نمی‌آید؛ سیورت (<Bdi>Sv</Bdi>) کمیت وزن‌دار حفاظتی است و در مدل به کار نمی‌رود.
      </div>
    </div>
  );
}
