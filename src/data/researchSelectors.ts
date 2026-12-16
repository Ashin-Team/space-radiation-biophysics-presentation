// READ-ONLY SELECTORS OVER PRECOMPUTED PHASE 3 RECORDS.
// ZERO NUMERICAL SOLVERS, INTEGRATION, FITTING, OR MODEL EVALUATION HERE.

import { RESEARCH_DATA } from './generated/researchData';

export type ParticleId = 'gamma' | 'H' | 'Si' | 'Fe';
export type CellTypeId = 'IMR-90' | 'HDF';

export const PARTICLE_STYLE: Record<
  ParticleId,
  { labelFa: string; shortFa: string; color: string; dash?: string; marker: 'circle' | 'square' | 'triangle' | 'diamond' }
> = {
  gamma: { labelFa: 'گاما (مرجع فوتونی)', shortFa: 'γ', color: '#C5C8C1', dash: undefined, marker: 'circle' },
  H: { labelFa: 'پروتون (H)', shortFa: 'H', color: '#7AA6B8', dash: '7 5', marker: 'square' },
  Si: { labelFa: 'سیلیسیم (Si)', shortFa: 'Si', color: '#9DAE9A', dash: '10 4 2 4', marker: 'triangle' },
  Fe: { labelFa: 'آهن (Fe)', shortFa: 'Fe', color: '#D1B483', dash: '3 4', marker: 'diamond' },
};

export function getFeYieldBrackets() {
  const rows = RESEARCH_DATA.radiationYields.filter((r) => r.particle === 'Fe');
  const e1 = rows.find((r) => r.record_type === 'partrac_endpoint' && r.energy_mev_u === 512)!;
  const e2 = rows.find((r) => r.record_type === 'partrac_endpoint' && r.energy_mev_u === 1000)!;
  const target = RESEARCH_DATA.e02Pipeline1Gy.find((r) => r.particle === 'Fe')!;
  return { e1, e2, target };
}

export function getE02Pipeline1Gy() {
  return RESEARCH_DATA.e02Pipeline1Gy;
}

export function getTimeCourse(cell: CellTypeId, particle: ParticleId) {
  return RESEARCH_DATA.e03TimeCourse1Gy.filter((r) => r.cell_type === cell && r.particle === particle);
}

export function getKeyTimepoints(cell: CellTypeId, particle: ParticleId) {
  return RESEARCH_DATA.e03KeyTimepoints1Gy.filter((r) => r.cell_type === cell && r.particle === particle);
}

export function getOizumiDiagnostics(ion: 'H' | 'He' | 'C') {
  return RESEARCH_DATA.e03OizumiDiagnostics.filter((r) => r.ion_species === ion);
}

export function getSameN0SweepF() {
  return RESEARCH_DATA.e03SameN0Synthetic.filter(
    (r) => r.sweep_parameter === 'vary_f_t0' && r.time_h === 336
  );
}

export function getDoseSweep(cell: CellTypeId, particle: ParticleId) {
  return RESEARCH_DATA.e01DoseSweep.filter((r) => r.cell_type === cell && r.particle === particle);
}

export function getDoseKeyObservations(cell: CellTypeId) {
  return RESEARCH_DATA.e01DoseKeyPoints.filter(
    (r) => r.cell_type === cell && r.observation_fraction !== null
  );
}

export function getOfatExtremaImr90_4Gy() {
  const rows = RESEARCH_DATA.e04OfatSensitivity.filter(
    (r) => r.cell_type === 'IMR-90' && r.dose_gy === 4 && r.time_h === 336
  );
  const order = ['f_t0', 'y_dsb', 'b50', 'k_slow', 'k_fast'] as const;
  return order.map((param) => {
    const sub = rows.filter((r) => r.parameter === param);
    const minRow = sub.reduce((a, b) => (b.delta_s_c_pp < a.delta_s_c_pp ? b : a), sub[0]);
    const maxRow = sub.reduce((a, b) => (b.delta_s_c_pp > a.delta_s_c_pp ? b : a), sub[0]);
    return {
      parameter: param,
      perturbationType: sub[0].perturbation_type,
      minDelta: minRow.delta_s_c_pp,
      maxDelta: maxRow.delta_s_c_pp,
      minParticle: minRow.particle,
      maxParticle: maxRow.particle,
      rows: sub,
    };
  });
}

export function getPostHocFMinus20Scenario() {
  return RESEARCH_DATA.e04RankingScenarios.find(
    (r) => r.scenario_group === 'ion_f_shift' && r.perturbation_value === -0.2
  )!;
}

export function getE05Cases() {
  return RESEARCH_DATA.e05EndpointCases12;
}

export function getE05OverallMetrics() {
  return RESEARCH_DATA.e05MetricsSummary.filter((r) => r.group_type === 'overall');
}
