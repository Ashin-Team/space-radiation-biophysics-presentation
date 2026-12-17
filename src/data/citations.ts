export interface CitationItem {
  id: string;
  shortLabel: string;
  authorsYear: string;
  title: string;
  journal: string;
  doi?: string;
  license?: string;
  reportRole: string;
}

export const CITATIONS: Record<string, CitationItem> = {
  A1_Pitcher: {
    id: 'A1_Pitcher',
    shortLabel: '[2] Pitcher et al., 2025',
    authorsYear: 'Pitcher L.E. et al. (2025)',
    title: 'Space radiation induces distinct senescent phenotypes: Implications for space travel.',
    journal: 'npj Aging, 11, 95',
    doi: 'https://doi.org/10.1038/s41514-025-00272-7',
    license: 'CC BY-NC-ND 4.0',
    reportRole: 'شکل‌های ۱ و ۲، روش سنجش، داده‌های تقریبی SA-β-Gal روز ۱۴ در IMR-90 و HDF و پاسخ ISR.',
  },
  A2_Asaithamby: {
    id: 'A2_Asaithamby',
    shortLabel: '[1] Asaithamby et al., 2011',
    authorsYear: 'Asaithamby A., Hu B. & Chen D.J. (2011)',
    title: 'Unrepaired clustered DNA lesions induce chromosome breakage in human cells.',
    journal: 'PNAS, 108, 8293–8298',
    doi: 'https://doi.org/10.1073/pnas.1016045108',
    license: 'استفاده آموزشی دانشگاهی با انتساب منبع (تصویر بدون تغییر از پیش‌نویس گزارش)',
    reportRole: 'شکل‌های پیوست S1A و S3C و جدول S1؛ شواهد هم‌مکانی کانون‌ها و ناهنجاری کروموزومی.',
  },
  A3_GonzalezGualda: {
    id: 'A3_GonzalezGualda',
    shortLabel: '[3] González-Gualda et al., 2021',
    authorsYear: 'González-Gualda E., Baker A.G., Fruk L. & Muñoz-Espín D. (2021)',
    title: 'A guide to assessing cellular senescence in vitro and in vivo.',
    journal: 'The FEBS Journal, 288, 56–80',
    doi: 'https://doi.org/10.1111/febs.15570',
    license: 'CC BY 4.0 (نسخه ناشر از مخزن دانشگاه کمبریج، صفحه ۵۸)',
    reportRole: 'تعریف پیری سلولی، مسیرهای p53/p21 و p16/RB، و شکل ۱ نشانگرهای چندگانه پیری.',
  },
  A4_McMahon: {
    id: 'A4_McMahon',
    shortLabel: '[5] McMahon et al., 2016',
    authorsYear: 'McMahon S.J. et al. (2016)',
    title: 'Mechanistic Modelling of DNA Repair and Cellular Survival Following Radiation-Induced DNA Damage.',
    journal: 'Scientific Reports, 6, 33290',
    doi: 'https://doi.org/10.1038/srep33290',
    license: 'CC BY 4.0',
    reportRole: 'بخش DSB Induction، جدول ۱ و بحث ترمیم اشتباه؛ منشأ ژنوم دیپلوئید مرجع (6.1 Gbp) و بازده فوتونی (5.738).',
  },
  A5_Oizumi: {
    id: 'A5_Oizumi',
    shortLabel: '[4] Oizumi et al., 2020',
    authorsYear: 'Oizumi T. et al. (2020)',
    title: 'Repair Kinetics of DNA Double Strand Breaks Induced by Simulated Space Radiation.',
    journal: 'Life, 10, 341',
    doi: 'https://doi.org/10.3390/life10120341',
    license: 'CC BY 4.0',
    reportRole: 'شکل 3B؛ کانون‌های 53BP1 در سلول‌های TIG-3-20 پس از ۱ Gy و محدودیت تفسیر آن‌ها به‌عنوان شمارش مستقیم DSB.',
  },
  A6_Radstake: {
    id: 'A6_Radstake',
    shortLabel: '[6] Radstake et al., 2024',
    authorsYear: 'Radstake W. et al. (2024)',
    title: 'Exploring the LET dependence of DNA DSB repair kinetics using the DR DNA database.',
    journal: 'Journal of Radiation Research, 65, 651–657',
    doi: 'https://doi.org/10.1093/jrr/rrae071',
    license: 'CC BY 4.0',
    reportRole: 'معادله ۱ و جدول ۱؛ ساختار دو-نمایی ترمیم، نرخ‌های مرجع یونی (0.50 و 0.07 h⁻¹) و برازش کلی فوتونی.',
  },
  A7_Huang: {
    id: 'A7_Huang',
    shortLabel: '[7] Huang et al., 2026',
    authorsYear: 'Huang C.-W., Baiocco G. & Kundrát P. (2026)',
    title: 'Comprehensive database of track-structure simulations on DNA damage by H–Fe ions up to 1 GeV/u for space radiation biology.',
    journal: 'Scientific Reports, 16, 26153',
    doi: 'https://doi.org/10.1038/s41598-026-55264-8',
    license: 'CC BY 4.0',
    reportRole: 'جدول تکمیلی S1، ستون‌های D, E, H, I, J؛ بازده شبیه‌سازی PARTRAC برای H و Si و Fe.',
  },
  A8_V4Model: {
    id: 'A8_V4Model',
    shortLabel: '[8] مستندات و خروجی‌های V4 Rev. 2',
    authorsYear: 'پروژه مدل مرجع V4 Rev. 2',
    title: 'MODEL_V4.md, PHASE_3_REPORT.md, PHASE_4_REPORT.md و خروجی‌های ثبت‌شده آزمایش‌های E01–E05',
    journal: 'مخزن مدل مرجع پروژه بیوفیزیک (فقط-خواندنی)',
    reportRole: 'قرارداد ریاضی ثابت V4 Rev. 2 و فایل‌های ثبت‌شده CSV/SVG در results/phase3/.',
  },
};
