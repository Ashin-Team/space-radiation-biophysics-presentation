import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import type { SlideProps } from './types';

export function Slide04Coordinates({ cue }: SlideProps) {
  const focusE = cue === 0;
  const focusD = cue === 1;
  const focusLet = cue >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۱.۲ گزارش و رابطه F01 — تفکیک کمیت‌های فیزیکی" />
        <h1 className="slide-title">انرژی، دوز و <Bdi>LET</Bdi> یک کمیت نیستند</h1>
      </div>

      {/* Calibrated measurement plate */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '18px', justifyContent: 'center' }}>
        <svg viewBox="0 0 1740 420" width="100%" height="64%" role="img" aria-label="لوح اندازه‌گیری برای انرژی جنبشی، دوز جذب‌شده و انتقال خطی انرژی">
          {/* Incident ion energy reservoir (E) */}
          <g opacity={focusE ? 1 : 0.45}>
            <rect x="60" y="95" width="290" height="130" fill="var(--surface)" stroke={focusE ? 'var(--sand)' : 'var(--rule-strong)'} strokeWidth={focusE ? '3' : '1.5'} />
            <text x="205" y="140" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              انرژی جنبشی ذره (E)
            </text>
            <text x="205" y="182" fill="var(--ink)" fontSize="26" fontWeight="700" textAnchor="middle">
              MeV/u
            </text>
            <line x1="350" y1="160" x2="470" y2="160" stroke="var(--sand)" strokeWidth="4" />
            <polygon points="484,160 462,150 462,170" fill="var(--sand)" />
          </g>

          {/* Target volume of mass m (D = E_abs / m) */}
          <g opacity={focusD ? 1 : 0.65}>
            <rect
              x="485"
              y="48"
              width="860"
              height="240"
              fill="var(--surface)"
              stroke={focusD ? 'var(--sand)' : 'var(--rule-strong)'}
              strokeWidth={focusD ? '3' : '1.5'}
            />
            <text x="1315" y="90" fill={focusD ? 'var(--sand)' : 'var(--ink-2)'} fontSize="24" fontWeight="700" textAnchor="end">
              هدف با جرم <tspan fontFamily="var(--font-mono)">m_target</tspan>
            </text>
            {/* Particle track through target */}
            <line x1="485" y1="160" x2="1520" y2="160" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="8 4" />
            {/* Local deposition marks */}
            {[560, 620, 690, 745, 790, 820, 865, 930, 995, 1080, 1170, 1255].map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={160 + ((idx % 3) - 1) * 26}
                r={focusD ? 8 : 6}
                fill={focusD ? 'var(--sand)' : 'var(--sage)'}
              />
            ))}
            <text x="915" y="264" fill={focusD ? 'var(--sand)' : 'var(--ink)'} fontSize="26" fontWeight="700" textAnchor="middle">
              دوز جذب‌شده: D = E_abs / m_target (واحد Gy = J/kg)
            </text>
          </g>

          {/* Local path-length ruler Δx (LET) */}
          <g opacity={focusLet ? 1 : 0.45}>
            <rect
              x="715"
              y="108"
              width="210"
              height="104"
              fill="var(--sand-soft)"
              stroke={focusLet ? 'var(--sand)' : 'var(--sage)'}
              strokeWidth={focusLet ? '3' : '1.5'}
            />
            <line x1="715" y1="322" x2="925" y2="322" stroke="var(--sand)" strokeWidth="2.5" />
            <line x1="715" y1="308" x2="715" y2="336" stroke="var(--sand)" strokeWidth="2.5" />
            <line x1="925" y1="308" x2="925" y2="336" stroke="var(--sand)" strokeWidth="2.5" />
            <text x="820" y="362" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="middle">
              بازه مسیر Δx ← انتقال خطی انرژی: LET ≈ −dE/dx (keV/µm)
            </text>
          </g>
        </svg>

        {/* Bottom restrained comparison: same dose, different spatial distribution */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '24px',
            alignItems: 'center',
            borderTop: '1px solid var(--rule-quiet)',
            paddingTop: '16px',
          }}
          className="slide-grid-3col"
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
            />
          </div>
        </div>
      </div>

      <div className="caveat-line">
        دوز جذب‌شده (<Bdi>Gy</Bdi>) ورودی مستقل مدل <Bdi>V4</Bdi> است و از <Bdi>LET</Bdi> به‌تنهایی به دست نمی‌آید؛ سیورت (<Bdi>Sv</Bdi>) کمیت وزن‌دار حفاظتی است و ورودی مدل نیست.
      </div>
    </div>
  );
}
