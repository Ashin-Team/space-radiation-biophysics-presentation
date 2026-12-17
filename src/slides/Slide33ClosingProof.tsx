import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

const OUT_OF_RANGE_CONDITIONS = [
  { cell: 'IMR-90', ion: 'H', dose: '0.5 Gy', obs: '21.1%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
  { cell: 'IMR-90', ion: 'H', dose: '4.0 Gy', obs: '61.5%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
  { cell: 'HDF', ion: 'H', dose: '0.5 Gy', obs: '38.0%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
  { cell: 'HDF', ion: 'H', dose: '4.0 Gy', obs: '64.5%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
  { cell: 'HDF', ion: 'Fe', dose: '0.5 Gy', obs: '62.5%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
  { cell: 'HDF', ion: 'Fe', dose: '4.0 Gy', obs: '75.3%', status: 'بزرگ‌تر از 14.29 h (خارج از سقف)' },
];

export function Slide33ClosingProof(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="تبیین ساختاری محدودیت مدل و جمع‌بندی پژوهش" />
        <h1 className="slide-title">نتیجه پژوهش: چه چیزی را فهمیدیم و چه چیزی را نه؟</h1>
      </div>

      {/* Two-part quantitative structural proof */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '24px',
          flex: 1,
          minHeight: 0,
        }}
        className="slide-grid-2col"
      >
        {/* Proof 1: Reachable Hz interval [2.00, 14.29] h & inverse relation */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '21px', color: 'var(--sand)' }}>
              ۱. سقف ریاضی زمان ماندگاری با نرخ‌های ثابت یونی
            </strong>
            <div style={{ textAlign: 'center' }}>
              <MathBlock size="md" display tex={String.raw`B_{\mathrm{req}} = B_{50}\frac{S_{\mathrm{obs}}-s_0}{1-S_{\mathrm{obs}}},\qquad H_{\mathrm{req}} = \frac{B_{\mathrm{req}}}{G D Y_z}`} />
            </div>
          </div>

          <svg viewBox="0 0 700 94" width="100%" height="86" role="img" aria-label="بازه دسترس‌پذیر Hz بین ۲ تا ۱۴٫۲۹ ساعت و فراتر رفتن شش شرط">
            <line x1="40" y1="46" x2="660" y2="46" stroke="var(--rule-quiet)" strokeWidth="2.2" />
            <rect x="88" y="32" width="230" height="28" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" />
            <SvgTextLtr x="88" y="80" fill="var(--sage)" fontSize="16" fontWeight="600" textAnchor="middle">2.00 h (f=1)</SvgTextLtr>
            <SvgTextLtr x="318" y="80" fill="var(--sage)" fontSize="16" fontWeight="600" textAnchor="middle">14.29 h (f=0)</SvgTextLtr>
            <SvgTextFa x="203" y="21" fill="var(--sage)" fontSize="16" fontWeight="700" textAnchor="middle">بازه مجاز مدل</SvgTextFa>

            <line x1="330" y1="46" x2="640" y2="46" stroke="var(--error)" strokeWidth="2.8" strokeDasharray="6 4" pathLength={100} className="anim-draw" />
            <polygon points="656,46 636,38 636,54" fill="var(--error)" />
            <SvgTextFa x="495" y="21" fill="var(--error)" fontSize="16" fontWeight="700" textAnchor="middle">
              ۶ شرط خارج از سقف (فراتر از 14.29 h) — اصلاح f کافی نیست
            </SvgTextFa>
          </svg>

          <table className="data-table">
            <thead>
              <tr>
                <th>رده</th>
                <th>یون</th>
                <th>دوز</th>
                <th>مشاهده</th>
                <th>وضعیت <Bdi>H<sub>req</sub></Bdi></th>
              </tr>
            </thead>
            <tbody>
              {OUT_OF_RANGE_CONDITIONS.map((c, idx) => (
                <tr key={idx}>
                  <td><Bdi>{c.cell}</Bdi></td>
                  <td><Bdi>{c.ion}</Bdi></td>
                  <td><Bdi>{c.dose}</Bdi></td>
                  <td className="num-tabular"><Bdi>{c.obs}</Bdi></td>
                  <td style={{ color: 'var(--error)', fontSize: '15px' }}>{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Proof 2: HDF Fe Dose-Ratio Mismatch 8:1 vs 1.97:1 (ZERO Persian inside KaTeX!) */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--surface)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
            ۲. ناسازگاری نسبت دوز در <Bdi>HDF Fe</Bdi> (بدون نیاز به هیچ برازش تازه)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <MathBlock size="lg" tex={String.raw`q(D) = \frac{S - s_0}{1 - S} \implies \frac{q(4\,\mathrm{Gy})}{q(0.5\,\mathrm{Gy})} = 8`} display />
            <span style={{ fontSize: '19px', color: 'var(--sand)', fontWeight: 600 }}>
              (الزام خطی ساختار مدل در نسبت دوز ۴ به ۰٫۵ گری)
            </span>
          </div>

          <svg viewBox="0 0 560 185" width="100%" height="178" role="img" aria-label="مقایسه نسبت ۸ به ۱ در مدل با نسبت ۱٫۹۷ به ۱ در مشاهدات HDF Fe">
            <SvgTextFa x="208" y="42" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="start">نسبت الزامی مدل (ثابت):</SvgTextFa>
            <rect x="224" y="20" width="248" height="30" rx="3" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2" className="anim-bar-x" />
            <SvgTextLtr x="484" y="42" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="start">8.00 : 1</SvgTextLtr>

            <SvgTextFa x="208" y="110" fill="var(--error)" fontSize="18" fontWeight="700" textAnchor="start">نسبت مشاهده‌شده تقریبی:</SvgTextFa>
            <rect x="224" y="88" width="61" height="30" rx="3" fill="var(--error-soft)" stroke="var(--error)" strokeWidth="2" className="anim-bar-x" />
            <SvgTextLtr x="298" y="110" fill="var(--error)" fontSize="18" fontWeight="700" textAnchor="start">≈ 1.97 : 1</SvgTextLtr>

            <SvgTextFa x="280" y="164" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
              بنابراین حتی تنظیم یک ضریب ثابت نیز نمی‌تواند هر دو نقطه ۰٫۵ و ۴ Gy را هم‌زمان بازتولید کند.
            </SvgTextFa>
          </svg>

          <div className="caveat-line" style={{ fontSize: '17px' }}>
            مشروط به فرض‌های مدل خطی-مقیاسی و خوانش‌های تقریبی <Bdi>Pitcher</Bdi> است؛ داده‌های حاضر علت دقیق زیست‌شناختی این شکاف را اثبات نمی‌کنند.
          </div>
        </div>
      </div>

      {/* Final calm conclusion */}
      <div
        className="anim-stagger-3"
        style={{
          borderTop: '2px solid var(--sand)',
          paddingTop: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div style={{ fontSize: '25px', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.45 }}>
          تاریخچه ترمیم نسبت به مدل دوزمحور مفید بود؛ برتری آن نسبت به تعداد شکست اولیه در کل داده‌ها تأیید نشد.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', fontSize: '17px', color: 'var(--ink-2)', lineHeight: 1.5 }} className="slide-grid-3col">
          <div>• کالیبراسیون گاما با دو نقطه غیرصفر و خوانش تقریبی شکل‌ها (بدون وزن <Bdi>SEM</Bdi>)</div>
          <div>• انتقال ضرایب ترمیم بین رده‌های سلولی و انرژی‌های متفاوت و تک‌نقطه پایانی روز ۱۴</div>
          <div>• نبود مرگ و تکثیر سلولی، <Bdi>ROS</Bdi>، <Bdi>ISR</Bdi> و <Bdi>SASP</Bdi> در مدل؛ آزمون قوی‌تر نیازمند سری زمانی ترمیم و چند نشانگر هم‌زمان است</div>
        </div>
      </div>
    </div>
  );
}
