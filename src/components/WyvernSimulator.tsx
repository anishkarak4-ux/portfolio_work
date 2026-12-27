import React, { useState, useMemo } from 'react';
import { Cpu, Database } from 'lucide-react';

interface BusinessRecord {
  name: string;
  address: string;
}

interface PresetPair {
  recordA: BusinessRecord;
  recordB: BusinessRecord;
  explanation: string;
}

// Made-up businesses showing the kinds of noise in the challenge data
const PRESET_PAIRS: PresetPair[] = [
  {
    recordA: { name: "Sharma Textiles Pvt Ltd", address: "214 MG Road, Pune 411001" },
    recordB: { name: "Sharma Textile", address: "214, M.G. Rd, Near Clock Tower, Pune 411001" },
    explanation: "Same business. The name and road are written differently, but the building number and postal code agree."
  },
  {
    recordA: { name: "Unity Bank Park Street Branch", address: "122 Park Street, Kolkata 700016" },
    recordB: { name: "Unity Bank Salt Lake Branch", address: "458 Sector V, Kolkata 700091" },
    explanation: "Different branches of one bank. The names look alike, but the address numbers do not match."
  },
  {
    recordA: { name: "Harbor Coffee Roasters Inc", address: "1180 Harbor Avenue Suite 4, Seattle 98126" },
    recordB: { name: "Harbour Coffee Roasters LLC", address: "1180 Harbor Ave, Seattle WA 98126" },
    explanation: "Same business with a spelling variation and a different legal suffix. The address numbers agree."
  }
];

// Pure TS metric helpers
function levenshteinDistance(s1: string, s2: string): number {
  const m = s1.length;
  const n = s2.length;
  const d: number[][] = [];

  for (let i = 0; i <= m; i++) d[i] = [i];
  for (let j = 0; j <= n; j++) d[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1].toLowerCase() === s2[j - 1].toLowerCase() ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + cost
      );
    }
  }
  return d[m][n];
}

function tokenJaccard(s1: string, s2: string): number {
  const t1 = new Set(s1.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(Boolean));
  const t2 = new Set(s2.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(Boolean));
  if (t1.size === 0 && t2.size === 0) return 1.0;
  
  const intersection = new Set([...t1].filter(x => t2.has(x)));
  const union = new Set([...t1, ...t2]);
  return intersection.size / union.size;
}

const LEGAL_SUFFIXES = new Set(['pvt', 'ltd', 'inc', 'llc', 'corp', 'gmbh', 'sarl', 'limited']);

function normalizeName(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((t) => t && !LEGAL_SUFFIXES.has(t))
    .join(' ');
}

const SOUNDEX_CODES: Record<string, string> = {
  b: '1', f: '1', p: '1', v: '1',
  c: '2', g: '2', j: '2', k: '2', q: '2', s: '2', x: '2', z: '2',
  d: '3', t: '3',
  l: '4',
  m: '5', n: '5',
  r: '6'
};

// Words that sound alike share a code, such as "harbor" and "harbour" (H616)
function soundex(word: string): string {
  const letters = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!letters) return '';
  let code = letters[0].toUpperCase();
  let previous = SOUNDEX_CODES[letters[0]] ?? '';
  for (const letter of letters.slice(1)) {
    const digit = SOUNDEX_CODES[letter] ?? '';
    if (digit && digit !== previous) code += digit;
    if (code.length === 4) break;
    if (letter !== 'h' && letter !== 'w') previous = digit;
  }
  return code.padEnd(4, '0');
}

// Share of address numbers (3+ digits) found in both records
function sharedNumberRatio(a: string, b: string): number {
  const n1 = new Set(a.match(/\d{3,}/g) ?? []);
  const n2 = new Set(b.match(/\d{3,}/g) ?? []);
  const union = new Set([...n1, ...n2]);
  if (union.size === 0) return 0;
  return [...n1].filter((n) => n2.has(n)).length / union.size;
}

export const WyvernSimulator: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [nameA, setNameA] = useState(PRESET_PAIRS[0].recordA.name);
  const [nameB, setNameB] = useState(PRESET_PAIRS[0].recordB.name);
  const [addressA, setAddressA] = useState(PRESET_PAIRS[0].recordA.address);
  const [addressB, setAddressB] = useState(PRESET_PAIRS[0].recordB.address);

  const loadPreset = (idx: number) => {
    setSelectedPreset(idx);
    setNameA(PRESET_PAIRS[idx].recordA.name);
    setNameB(PRESET_PAIRS[idx].recordB.name);
    setAddressA(PRESET_PAIRS[idx].recordA.address);
    setAddressB(PRESET_PAIRS[idx].recordB.address);
  };

  const preset = PRESET_PAIRS[selectedPreset];
  const isUnedited =
    nameA === preset.recordA.name &&
    nameB === preset.recordB.name &&
    addressA === preset.recordA.address &&
    addressB === preset.recordB.address;

  // Metrics computation
  const metrics = useMemo(() => {
    const a = normalizeName(nameA);
    const b = normalizeName(nameB);
    const hasNames = a.length > 0 && b.length > 0;

    const jaccard = hasNames ? tokenJaccard(a, b) : 0;
    const maxLen = Math.max(a.length, b.length);
    const levRatio = hasNames ? (maxLen - levenshteinDistance(a, b)) / maxLen : 0;
    const codeA = soundex(a.split(' ')[0]);
    const soundsAlike = hasNames && codeA !== '' && codeA === soundex(b.split(' ')[0]);
    const sharedNumbers = sharedNumberRatio(addressA, addressB);

    // Hand-set weights for this demo. The real project uses a trained XGBoost model.
    const score = jaccard * 0.15 + levRatio * 0.4 + (soundsAlike ? 0.05 : 0) + sharedNumbers * 0.4;

    return {
      jaccard: (jaccard * 100).toFixed(1),
      levRatio: (levRatio * 100).toFixed(1),
      soundsAlike,
      sharedNumbers: (sharedNumbers * 100).toFixed(0),
      score: (score * 100).toFixed(1),
      isMatch: score >= 0.65
    };
  }, [nameA, nameB, addressA, addressB]);

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20">
              <Cpu className="w-4 h-4" />
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Wyvern Entity Matching Demo
            </h3>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Simplified browser demo using 4 of the project's 50 matching features
          </p>
        </div>

        {/* Preset Selectors */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">Presets:</span>
          <div className="flex gap-1.5 overflow-x-auto">
            {PRESET_PAIRS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => loadPreset(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                  selectedPreset === idx
                    ? 'bg-brand-500 text-slate-950 font-bold shadow-md shadow-brand-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                Sample {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        
        {/* Record A */}
        <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/90 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="text-brand-400 font-semibold">RECORD CANDIDATE A</span>
            <span>Business listing</span>
          </div>
          <div>
            <label className="text-[11px] font-mono text-slate-500 block mb-1">Business Name</label>
            <input
              type="text"
              value={nameA}
              onChange={(e) => setNameA(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-brand-500/50 font-mono"
            />
          </div>
          <div>
            <label className="text-[11px] font-mono text-slate-500 block mb-1">Address</label>
            <input
              type="text"
              value={addressA}
              onChange={(e) => setAddressA(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-brand-500/50 font-mono"
            />
          </div>
        </div>

        {/* Record B */}
        <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/90 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="text-cyan-400 font-semibold">RECORD CANDIDATE B</span>
            <span>Business listing</span>
          </div>
          <div>
            <label className="text-[11px] font-mono text-slate-500 block mb-1">Business Name</label>
            <input
              type="text"
              value={nameB}
              onChange={(e) => setNameB(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50 font-mono"
            />
          </div>
          <div>
            <label className="text-[11px] font-mono text-slate-500 block mb-1">Address</label>
            <input
              type="text"
              value={addressB}
              onChange={(e) => setAddressB(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50 font-mono"
            />
          </div>
        </div>

      </div>

      {/* Feature Telemetry & Match Verdict */}
      <div className="bg-slate-900/60 rounded-xl p-5 border border-slate-800 space-y-4">
        
        {/* Metric bars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 block">Name Word Overlap</span>
            <span className="text-lg font-bold text-white font-mono">{metrics.jaccard}%</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 block">Name Similarity</span>
            <span className="text-lg font-bold text-white font-mono">{metrics.levRatio}%</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 block">Shared Address Numbers</span>
            <span className="text-lg font-bold text-white font-mono">{metrics.sharedNumbers}%</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 block">Sounds Alike (Soundex)</span>
            <span className={`text-lg font-bold font-mono ${metrics.soundsAlike ? 'text-emerald-400' : 'text-rose-400'}`}>
              {metrics.soundsAlike ? 'MATCH' : 'MISMATCH'}
            </span>
          </div>
        </div>

        {/* Prediction Bar */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-slate-300 font-semibold flex items-center gap-1.5">
              <span>Demo Match Score:</span>
              <span className="text-brand-400">{metrics.score}%</span>
            </span>
            <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase ${
              metrics.isMatch 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}>
              {metrics.isMatch ? 'Linked Same Entity' : 'Different Entities (Pruned)'}
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                metrics.isMatch
                  ? 'bg-gradient-to-r from-brand-500 to-emerald-400'
                  : 'bg-gradient-to-r from-rose-500 to-amber-500'
              }`}
              style={{ width: `${metrics.score}%` }}
            />
          </div>
        </div>

        {/* Technical Insight */}
        <div className="text-xs text-slate-400 bg-slate-950/40 p-3 rounded-lg border border-slate-800/60 font-mono flex items-start gap-2">
          <Database className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
          <span>
            {isUnedited && <>{preset.explanation} </>}
            This demo uses hand-set weights. In the 72-hour Amazon ML Challenge, the team's 8 blocking rules narrowed trillions of possible pairs to 336.9M candidates, which a trained 1,000-tree XGBoost model then scored.
          </span>
        </div>

      </div>
    </div>
  );
};
