import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSET_MANIFEST } from '../src/data/assetManifest';
import { RESEARCH_DATA } from '../src/data/generated/researchData';
import {
  getE02Pipeline1Gy,
  getE05Cases,
  getE05OverallMetrics,
  getFeYieldBrackets,
  getOfatExtremaImr90_4Gy,
  getPostHocFMinus20Scenario,
  getSameN0SweepF,
  getTimeCourse,
} from '../src/data/researchSelectors';
import { DECK_SPEAKERS_LINE_FA, DECK_TITLE_FA, SLIDES } from '../src/data/slides';

const ROOT = process.cwd();

describe('Deck Structure & Editorial Contract', () => {
  it('defines exactly 33 numbered slides with exact speaker allocations (1 + 9 + 9 + 14)', () => {
    expect(SLIDES).toHaveLength(33);
    expect(SLIDES.map((s) => s.index)).toEqual(Array.from({ length: 33 }, (_, i) => i + 1));
    expect(SLIDES.map((s) => s.id)).toEqual(
      Array.from({ length: 33 }, (_, i) => String(i + 1).padStart(2, '0'))
    );

    expect(SLIDES.filter((s) => s.chapter === 'opening')).toHaveLength(1);
    expect(SLIDES.filter((s) => s.chapter === 'anita')).toHaveLength(9);
    expect(SLIDES.filter((s) => s.chapter === 'fatemeh')).toHaveLength(9);
    expect(SLIDES.filter((s) => s.chapter === 'sina')).toHaveLength(14);
  });

  it('uses exact Persian title and speaker names', () => {
    expect(DECK_TITLE_FA).toBe('بررسی و مدل‌سازی اثر تابش‌های فضایی بر آسیب DNA، ترمیم و القای پیری سلولی');
    expect(DECK_SPEAKERS_LINE_FA).toBe('آنیتا | فاطمه | سینا');
    expect(SLIDES[0].title).toBe(DECK_TITLE_FA);
    expect(SLIDES.slice(1, 10).every((s) => s.speaker === 'آنیتا')).toBe(true);
    expect(SLIDES.slice(10, 19).every((s) => s.speaker === 'فاطمه')).toBe(true);
    expect(SLIDES.slice(19, 33).every((s) => s.speaker === 'سینا')).toBe(true);
  });
});

describe('Locked V4 Rev. 2 Data Contract Fidelity', () => {
  it('preserves Gamma null/unavailable cluster yields and energy/LET rather than zero', () => {
    const pipeline = getE02Pipeline1Gy();
    const gamma = pipeline.find((r) => r.particle === 'gamma')!;
    expect(gamma.energy_mev_u).toBeNull();
    expect(gamma.let_exp_kev_um).toBeNull();
    expect(gamma.let_sim_kev_um).toBeNull();
    expect(gamma.y_site_per_gy_gbp).toBeNull();
    expect(gamma.y_cluster_per_gy_gbp).toBeNull();
    expect(gamma.cluster_yield_ratio).toBeNull();
    expect(gamma.y_dsb_per_gy_gbp).toBeCloseTo(5.738, 6);
  });

  it('matches locked Fe brackets and 1 Gy IMR-90 benchmark at t=0, 12, 336 h', () => {
    const { e1, e2, target } = getFeYieldBrackets();
    expect(e1.energy_mev_u).toBe(512);
    expect(e1.y_dsb_per_gy_gbp).toBeCloseTo(15.861, 6);
    expect(e2.energy_mev_u).toBe(1000);
    expect(e2.y_dsb_per_gy_gbp).toBeCloseTo(15.46, 6);
    expect(target.y_dsb_per_gy_gbp).toBeCloseTo(15.76599297, 6);

    const feCourse = getTimeCourse('IMR-90', 'Fe');
    const t0 = feCourse.find((r) => r.time_h === 0)!;
    const t12 = feCourse.find((r) => r.time_h === 12)!;
    const t336 = feCourse.find((r) => r.time_h === 336)!;

    expect(t0.n0_dsb_per_cell).toBeCloseTo(96.17255712721675, 9);
    expect(t0.s_c_percent).toBeCloseTo(7.5, 9);
    expect(t0.misrepair_m).toBeNull();

    expect(t12.n_remaining_dsb_per_cell).toBeCloseTo(29.0107689133023, 9);
    expect(t12.q_removed_dsb_per_cell).toBeCloseTo(67.16178821391446, 9);
    expect(t12.burden_dsb_h_per_cell).toBeCloseTo(602.3323200841229, 9);
    expect(t12.s_c_percent).toBeCloseTo(23.672093830201412, 9);

    expect(t336.n_remaining_dsb_per_cell).toBeCloseTo(4.089570763515888e-9, 12);
    expect(t336.burden_dsb_h_per_cell).toBeCloseTo(1015.8844598131005, 9);
    expect(t336.s_c_percent).toBeCloseTo(31.852393805255293, 9);
  });

  it('matches Oizumi H, He, C diagnostics and Carbon boundary f=0', () => {
    const oiz = RESEARCH_DATA.summary.e03_time_and_repair.oizumi_summary;
    expect(oiz.H.f_1h).toBeCloseTo(0.7301740977, 6);
    expect(oiz.H.f_t0).toBeCloseTo(0.8062001406, 6);
    expect(oiz.H.rmse_post_1h).toBeCloseTo(0.0234278, 5);
    expect(oiz.He.rmse_post_1h).toBeCloseTo(0.0484297, 5);
    expect(oiz.C.f_t0).toBe(0);
    expect(oiz.C.at_boundary).toBe(true);
    expect(oiz.C.rmse_post_1h).toBeCloseTo(0.1289301, 5);
  });

  it('matches all 12 E05 held-out ion cases (excluding gamma) and Table 10 overall metrics', () => {
    const cases = getE05Cases();
    expect(cases).toHaveLength(12);
    expect(cases.every((c) => c.particle !== 'gamma')).toBe(true);

    const hdfFe05 = cases.find((c) => c.cell_type === 'HDF' && c.particle === 'Fe' && c.dose_gy === 0.5)!;
    expect(hdfFe05.observed_percent).toBeCloseTo(62.5, 4);
    expect(hdfFe05.pred_c_percent).toBeCloseTo(26.0942598, 4);
    expect(hdfFe05.residual_c_pp).toBeCloseTo(-36.4057402, 4);

    const overall = getE05OverallMetrics();
    const a = overall.find((m) => m.model_id === 'A')!;
    const b = overall.find((m) => m.model_id === 'B')!;
    const c = overall.find((m) => m.model_id === 'C')!;

    expect(a.rmse_pp).toBeCloseTo(24.2916, 3);
    expect(a.mae_pp).toBeCloseTo(20.209, 3);
    expect(b.rmse_pp).toBeCloseTo(18.7698, 3);
    expect(b.mae_pp).toBeCloseTo(14.0111, 3);
    expect(c.rmse_pp).toBeCloseTo(20.2881, 3);
    expect(c.mae_pp).toBeCloseTo(15.6009, 3);
  });

  it('matches E03 synthetic N0=100 endpoints and E04 OFAT extrema & post-hoc f-0.20 scenario', () => {
    const synth = getSameN0SweepF();
    const f0 = synth.find((r) => r.f_t0 === 0)!;
    const f1 = synth.find((r) => r.f_t0 === 1)!;
    expect(f0.s_b_endpoint_constant_percent).toBeCloseTo(26.7998, 3);
    expect(f0.s_c_percent).toBeCloseTo(38.4365, 3);
    expect(f1.s_c_percent).toBeCloseTo(13.5798, 3);

    const ofat = getOfatExtremaImr90_4Gy();
    const fRow = ofat.find((r) => r.parameter === 'f_t0')!;
    expect(fRow.minDelta).toBeCloseTo(-5.51, 2);
    expect(fRow.maxDelta).toBeCloseTo(4.63, 2);

    const postHoc = getPostHocFMinus20Scenario();
    expect(postHoc.c_rmse_pooled_pp).toBeCloseTo(17.7741, 3);
  });
});

describe('Asset Manifest & No-Engine Boundary', () => {
  it('ensures every manifested public asset file exists on disk', () => {
    for (const entry of ASSET_MANIFEST) {
      expect(entry.license.length).toBeGreaterThan(3);
      if (entry.path.startsWith('assets/')) {
        const full = path.join(ROOT, 'public', entry.path);
        expect(fs.existsSync(full), `Missing asset: ${full}`).toBe(true);
      }
    }
  });

  it('contains no scientific solver, numerical integration, or curve fitting in src/', () => {
    const srcFiles: string[] = [];
    const walk = (dir: string) => {
      for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, item.name);
        if (item.isDirectory()) {
          if (item.name !== 'generated') walk(full);
        } else if (item.name.endsWith('.ts') || item.name.endsWith('.tsx')) {
          srcFiles.push(full);
        }
      }
    };
    walk(path.join(ROOT, 'src'));

    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/run_phase3|least_squares|scipy|numpy|Math\.exp\(-k/);
    }
  });
});
