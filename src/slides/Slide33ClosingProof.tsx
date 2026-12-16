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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '20px', color: 'var(--sand)' }}>
              ۱. سقف ریاضی زمان ماندگاری با نرخ‌های ثابت یونی
            </strong>
            <MathBlock tex={String.raw`B_{\mathrm{req}} = B_{50}\frac{S_{\mathrm{obs}}-s_0}{1-S_{\mathrm{obs}}},\quad H_{\mathrm{req}} = \frac{B_{\mathrm{req}}}{G D Y_z}`} />
          </div>

          <svg viewBox="0 0 700 72" width="100%" height="62" role="img" aria-label="بازه دسترس‌پذیر Hz بین ۲ تا ۱۴٫۲۹ ساعت و فراتر رفتن شش شرط">
            <line x1="40" y1="36" x2="660" y2="36" stroke="var(--rule-quiet)" strokeWidth="2" />
            <rect x="88" y="24" width="230" height="24" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" />
            <SvgTextLtr x="88" y="64" fill="var(--sage)" fontSize="14" textAnchor="middle">2.00 h (f=1)</SvgTextLtr>
            <SvgTextLtr x="318" y="64" fill="var(--sage)" fontSize="14" textAnchor="middle">14.29 h (f=0)</SvgTextLtr>
            <SvgTextFa x="203" y="16" fill="var(--sage)" fontSize="14" fontWeight="700" textAnchor="middle">بازه مجاز مدل</SvgTextFa>

            <line x1="330" y1="36" x2="640" y2="36" stroke="var(--error)" strokeWidth="2.5" strokeDasharray="6 4" pathLength={100} className="anim-draw" />
            <polygon points="654,36 636,29 636,43" fill="var(--error)" />
            <SvgTextFa x="495" y="16" fill="var(--error)" fontSize="15" fontWeight="700" textAnchor="middle">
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
            <MathBlock tex={String.raw`q(D) = \frac{S - s_0}{1 - S} \implies \frac{q(4\,\mathrm{Gy})}{q(0.5\,\mathrm{Gy})} = 8`} display />
            <span style={{ fontSize: '17px', color: 'var(--sand)', fontWeight: 600 }}>
              (الزام خطی ساختار مدل در نسبت دوز ۴ به ۰٫۵ گری)
            </span>
          </div>

          <svg viewBox="0 0 560 155" width="100%" height="145" role="img" aria-label="مقایسه نسبت ۸ به ۱ در مدل با نسبت ۱٫۹۷ به ۱ در مشاهدات HDF Fe">
            <SvgTextFa x="208" y="34" fill="var(--sand)" fontSize="17" fontWeight="700" textAnchor="start">نسبت الزامی مدل (ثابت):</SvgTextFa>
            <rect x="224" y="16" width="248" height="24" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2" className="anim-bar-x" />
            <SvgTextLtr x="484" y="34" fill="var(--sand)" fontSize="17" fontWeight="700" textAnchor="start">8.00 : 1</SvgTextLtr>

            <SvgTextFa x="208" y="96" fill="var(--error)" fontSize="17" fontWeight="700" textAnchor="start">نسبت مشاهده‌شده تقریبی:</SvgTextFa>
            <rect x="224" y="78" width="61" height="24" fill="var(--error-soft)" stroke="var(--error)" strokeWidth="2" className="anim-bar-x" />
            <SvgTextLtr x="298" y="96" fill="var(--error)" fontSize="17" fontWeight="700" textAnchor="start">≈ 1.97 : 1</SvgTextLtr>

            <SvgTextFa x="280" y="140" fill="var(--ink-2)" fontSize="15" textAnchor="middle">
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
