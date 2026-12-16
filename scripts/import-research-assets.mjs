import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const PRESENTATION_ROOT = process.cwd();
const PARENT_DIR = path.resolve(PRESENTATION_ROOT, '..');
const MODEL_CANDIDATE = path.join(PARENT_DIR, 'مدل', 'SpaceRadiationBiophysics');

if (!fs.existsSync(MODEL_CANDIDATE)) {
  throw new Error(`Sibling model directory not found at expected location: ${MODEL_CANDIDATE}`);
}

const PHASE3_DIR = path.join(MODEL_CANDIDATE, 'results', 'phase3');
const FIGURES_DIR = path.join(PHASE3_DIR, 'figures');
const TABLES_DIR = path.join(PHASE3_DIR, 'tables');
const DATA_DIR = path.join(MODEL_CANDIDATE, 'data');

const OUT_FIGURES_DIR = path.join(PRESENTATION_ROOT, 'public', 'assets', 'research');
const OUT_DATA_DIR = path.join(PRESENTATION_ROOT, 'src', 'data', 'generated');
fs.mkdirSync(OUT_FIGURES_DIR, { recursive: true });
fs.mkdirSync(OUT_DATA_DIR, { recursive: true });

function parseCsv(filePath) {
  const text = fs.readFileSync(filePath, 'utf8').trim();
  const lines = text.split(/\r?\n/);
  const headers = lines[0].split(',');
  return lines.slice(1).map((line) => {
    const cells = line.split(',');
    const row = {};
    headers.forEach((h, idx) => {
      const raw = (cells[idx] ?? '').trim();
      if (raw === '') {
        row[h] = null;
      } else if (raw === 'True') {
        row[h] = true;
      } else if (raw === 'False') {
        row[h] = false;
      } else if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw)) {
        row[h] = Number(raw);
      } else {
        row[h] = raw;
      }
    });
    return row;
  });
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

const manifest = JSON.parse(fs.readFileSync(path.join(PHASE3_DIR, 'manifest.json'), 'utf8'));
const summary = JSON.parse(fs.readFileSync(path.join(PHASE3_DIR, 'summary.json'), 'utf8'));

// Verify input CSV sha256 against phase3 manifest (read-only audit)
const inputCheck = {};
for (const [csvName, expectedHash] of Object.entries(manifest.input_csv_sha256)) {
  const full = path.join(DATA_DIR, csvName);
  const actual = fs.existsSync(full) ? sha256(full) : null;
  inputCheck[csvName] = { expected: expectedHash, actual, match: actual === expectedHash };
  if (actual !== expectedHash) {
    throw new Error(`Input CSV SHA-256 mismatch for ${csvName}`);
  }
}

// Copy all 10 existing phase3 figures (.svg and .png)
const copiedFigures = [];
for (const entry of Object.values(manifest.figures)) {
  for (const ext of ['svg', 'png']) {
    const filename = entry[ext];
    const src = path.join(FIGURES_DIR, filename);
    const dst = path.join(OUT_FIGURES_DIR, filename);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing phase3 figure: ${src}`);
    }
    fs.copyFileSync(src, dst);
    copiedFigures.push({
      filename,
      bytes: fs.statSync(dst).size,
      sourceRelative: `../مدل/SpaceRadiationBiophysics/results/phase3/figures/${filename}`,
    });
  }
}

// Import needed precomputed tables (read-only)
const radiationYields = parseCsv(path.join(DATA_DIR, 'radiation_yields.csv'));
const e01DoseSweep = parseCsv(path.join(TABLES_DIR, 'e01_dose_sweep.csv')).map((r) => ({
  cell_type: r.cell_type,
  particle: r.particle,
  dose_gy: r.dose_gy,
  time_h: r.time_h,
  n0_dsb_per_cell: r.n0_dsb_per_cell,
  burden_dsb_h_per_cell: r.burden_dsb_h_per_cell,
  s_c_fraction: r.s_c_fraction,
  s_c_percent: r.s_c_percent,
  observation_fraction: r.observation_fraction,
  observation_role: r.observation_role,
  domain_status: r.domain_status,
}));
const e01DoseKeyPoints = parseCsv(path.join(TABLES_DIR, 'e01_dose_key_points.csv'));
const e02Pipeline1Gy = parseCsv(path.join(TABLES_DIR, 'e02_physical_pipeline_1gy.csv'));
const e02ParticleComparison = parseCsv(path.join(TABLES_DIR, 'e02_particle_comparison.csv'));
const e03TimeCourse1Gy = parseCsv(path.join(TABLES_DIR, 'e03_time_course_1gy.csv')).map((r) => ({
  cell_type: r.cell_type,
  particle: r.particle,
  dose_gy: r.dose_gy,
  time_h: r.time_h,
  n0_dsb_per_cell: r.n0_dsb_per_cell,
  r_fraction: r.r_fraction,
  n_fast_dsb_per_cell: r.n_fast_dsb_per_cell,
  n_slow_dsb_per_cell: r.n_slow_dsb_per_cell,
  n_remaining_dsb_per_cell: r.n_remaining_dsb_per_cell,
  q_removed_dsb_per_cell: r.q_removed_dsb_per_cell,
  h_residence_time_h: r.h_residence_time_h,
  h_asymptotic_h: r.h_asymptotic_h,
  burden_dsb_h_per_cell: r.burden_dsb_h_per_cell,
  s_c_fraction: r.s_c_fraction,
  s_c_percent: r.s_c_percent,
  misrepair_m: r.misrepair_m,
}));
const e03KeyTimepoints1Gy = parseCsv(path.join(TABLES_DIR, 'e03_key_timepoints_1gy.csv'));
const e03SameN0Synthetic = parseCsv(path.join(TABLES_DIR, 'e03_same_n0_synthetic_scenarios.csv'));
const e03OizumiDiagnostics = parseCsv(path.join(TABLES_DIR, 'e03_oizumi_repair_diagnostics.csv'));
const e04OfatSensitivity = parseCsv(path.join(TABLES_DIR, 'e04_ofat_sensitivity.csv'));
const e04RankingScenarios = parseCsv(path.join(TABLES_DIR, 'e04_c_vs_b_ranking_scenarios.csv'));
const e04MisrepairIndependence = parseCsv(path.join(TABLES_DIR, 'e04_misrepair_m_independence.csv'));
const e05EndpointCases12 = parseCsv(path.join(TABLES_DIR, 'e05_endpoint_cases_12.csv'));
const e05GammaCalibrationRows = parseCsv(path.join(TABLES_DIR, 'e05_gamma_calibration_fit_rows.csv'));
const e05MetricsSummary = parseCsv(path.join(TABLES_DIR, 'e05_metrics_summary.csv'));
const e05ResidenceSaturation = parseCsv(path.join(TABLES_DIR, 'e05_residence_time_saturation.csv'));

const payload = {
  provenance: {
    modelVersion: manifest.model_version,
    sourceCommit: manifest.source_commit,
    phase: manifest.phase,
    inputCheck,
  },
  summary,
  radiationYields,
  e01DoseSweep,
  e01DoseKeyPoints,
  e02Pipeline1Gy,
  e02ParticleComparison,
  e03TimeCourse1Gy,
  e03KeyTimepoints1Gy,
  e03SameN0Synthetic,
  e03OizumiDiagnostics,
  e04OfatSensitivity,
  e04RankingScenarios,
  e04MisrepairIndependence,
  e05EndpointCases12,
  e05GammaCalibrationRows,
  e05MetricsSummary,
  e05ResidenceSaturation,
};

const tsOut = `// AUTO-GENERATED READ-ONLY ADAPTER FROM PRECOMPUTED PHASE 3 RESEARCH OUTPUTS.
// DO NOT IMPLEMENT SCIENTIFIC EQUATIONS OR SOLVERS HERE.
// Source: ../مدل/SpaceRadiationBiophysics/results/phase3/ (Model ${manifest.model_version}, commit ${manifest.source_commit})

export const RESEARCH_DATA = ${JSON.stringify(payload, null, 2)} as const;

export type ResearchData = typeof RESEARCH_DATA;
`;

fs.writeFileSync(path.join(OUT_DATA_DIR, 'researchData.ts'), tsOut, 'utf8');

const inventoryMd = `# Research Asset & Provenance Inventory

- **Presentation Directory**: \`${path.basename(PRESENTATION_ROOT)}\` (only writable scope)
- **Discovered Sibling Model Directory (READ-ONLY)**: \`../مدل/SpaceRadiationBiophysics\`
- **Model Version Verified**: \`${manifest.model_version}\`
- **Source Commit Verified**: \`${manifest.source_commit}\`
- **Execution Confirmation**: Zero Python scripts, solvers, fits, or research tests were executed. All figures and table rows were imported read-only from precomputed Phase 3 artifacts.

## Input SHA-256 Verification
${Object.entries(inputCheck)
  .map(([k, v]) => `- \`${k}\`: \`${v.actual}\` (matches manifest: ${v.match})`)
  .join('\n')}

## Copied Precomputed Phase 3 Figures (\`public/assets/research/\`)
${copiedFigures.map((f) => `- \`${f.filename}\` (${f.bytes} bytes)`).join('\n')}

## Imported Precomputed CSV / JSON Tables (\`src/data/generated/researchData.ts\`)
- \`results/phase3/summary.json\`
- \`data/radiation_yields.csv\` (${radiationYields.length} rows)
- \`e01_dose_sweep.csv\` (${e01DoseSweep.length} rows)
- \`e01_dose_key_points.csv\` (${e01DoseKeyPoints.length} rows)
- \`e02_physical_pipeline_1gy.csv\` (${e02Pipeline1Gy.length} rows)
- \`e02_particle_comparison.csv\` (${e02ParticleComparison.length} rows)
- \`e03_time_course_1gy.csv\` (${e03TimeCourse1Gy.length} rows)
- \`e03_key_timepoints_1gy.csv\` (${e03KeyTimepoints1Gy.length} rows)
- \`e03_same_n0_synthetic_scenarios.csv\` (${e03SameN0Synthetic.length} rows)
- \`e03_oizumi_repair_diagnostics.csv\` (${e03OizumiDiagnostics.length} rows)
- \`e04_ofat_sensitivity.csv\` (${e04OfatSensitivity.length} rows)
- \`e04_c_vs_b_ranking_scenarios.csv\` (${e04RankingScenarios.length} rows)
- \`e04_misrepair_m_independence.csv\` (${e04MisrepairIndependence.length} rows)
- \`e05_endpoint_cases_12.csv\` (${e05EndpointCases12.length} rows)
- \`e05_gamma_calibration_fit_rows.csv\` (${e05GammaCalibrationRows.length} rows)
- \`e05_metrics_summary.csv\` (${e05MetricsSummary.length} rows)
- \`e05_residence_time_saturation.csv\` (${e05ResidenceSaturation.length} rows)
`;

fs.writeFileSync(path.join(PRESENTATION_ROOT, 'INVENTORY.md'), inventoryMd, 'utf8');
console.log(`Imported ${copiedFigures.length} figures and ${Object.keys(payload).length} datasets into src/data/generated/researchData.ts`);
