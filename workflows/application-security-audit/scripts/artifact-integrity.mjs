import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

// The caller owns and protects the plan, observation ledger and artifact root.
// Hashes establish byte integrity, not truth, provenance or test correctness.
export function checkArtifacts(root, observations, { maxFileBytes = 64 * 1024 * 1024, maxTotalBytes = 512 * 1024 * 1024 } = {}) {
  const errors = [];
  if (!Array.isArray(observations) || !Number.isSafeInteger(maxFileBytes) || !Number.isSafeInteger(maxTotalBytes) || maxFileBytes < 1 || maxTotalBytes < 1) return ['invalid-artifact-input'];
  let base;
  try { base = realpathSync(root); if (!lstatSync(base).isDirectory()) return ['invalid-artifact-root']; } catch { return ['invalid-artifact-root']; }
  const checked = new Map();
  let total = 0;
  for (const [index, observation] of observations.entries()) {
    const label = typeof observation?.id === 'string' && /^[a-z0-9][a-z0-9._-]{0,127}$/.test(observation.id) ? observation.id : String(index);
    const name = observation?.artifact;
    const digest = observation?.digest;
    if (typeof name !== 'string' || name.length > 1024 || isAbsolute(name) || !/^[A-Za-z0-9._/-]+$/.test(name) || name.split('/').some(p => !p || p === '.' || p === '..') || typeof digest !== 'string' || !/^sha256:[a-f0-9]{64}$/.test(digest)) { errors.push('invalid-artifact:' + label); continue; }
    const path = resolve(base, ...name.split('/'));
    const rel = relative(base, path);
    if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) { errors.push('artifact-outside-root:' + label); continue; }
    let fd;
    try {
      // Reject symlinks in all components, not just the leaf. The root must be protected against concurrent writes.
      let cursor = base;
      for (const part of name.split('/')) { cursor = join(cursor, part); if (lstatSync(cursor).isSymbolicLink()) throw Error('artifact-symlink'); }
      if (realpathSync(path) !== path) throw Error('artifact-path-changed');
      if (checked.has(path)) { if (checked.get(path) !== digest) errors.push('artifact-digest-mismatch:' + label); continue; }
      const leaf = lstatSync(path);
      if (!leaf.isFile()) throw Error('artifact-not-regular-file');
      fd = openSync(path, constants.O_RDONLY | (constants.O_NOFOLLOW || 0) | (constants.O_NONBLOCK || 0));
      const initial = fstatSync(fd);
      if (!initial.isFile() || initial.dev !== leaf.dev || initial.ino !== leaf.ino) throw Error('artifact-path-changed');
      if (initial.size > maxFileBytes || total + initial.size > maxTotalBytes) throw Error('artifact-budget');
      const hash = createHash('sha256');
      const buffer = Buffer.alloc(65536);
      let bytes = 0;
      for (;;) {
        const n = readSync(fd, buffer, 0, buffer.length, null);
        if (!n) break;
        bytes += n;
        if (bytes > maxFileBytes || total + bytes > maxTotalBytes) throw Error('artifact-budget');
        hash.update(buffer.subarray(0, n));
      }
      const end = fstatSync(fd);
      if (bytes !== initial.size || end.size !== initial.size || end.mtimeMs !== initial.mtimeMs || end.ctimeMs !== initial.ctimeMs) throw Error('artifact-changed');
      total += bytes;
      const actual = 'sha256:' + hash.digest('hex');
      checked.set(path, actual);
      if (actual !== digest) errors.push('artifact-digest-mismatch:' + label);
    } catch (e) {
      const code = typeof e?.message === 'string' && /^artifact-[a-z-]+$/.test(e.message) ? e.message : 'artifact-unavailable';
      errors.push(code + ':' + label);
    } finally { if (fd !== undefined) closeSync(fd); }
  }
  return [...new Set(errors)].sort();
}

// Every record from this run must be accounted for. Reject omitted contradictory results.
export function checkLedger(plan, report, observations) {
  if (!plan || !report || !Array.isArray(plan.checks) || !Array.isArray(report.results) || !Array.isArray(report.findings) || !Array.isArray(observations)) return ['invalid-ledger'];
  const referenced = new Set();
  const errors = [];
  const required = new Set(plan.checks.filter(c => c?.disposition === 'required').map(c => c.id));
  for (const result of report.results) if (required.has(result?.id)) for (const key of ['clean', 'fault', 'target', 'verify']) if (typeof result?.[key] === 'string') referenced.add(result[key]);
  for (const finding of report.findings) if (finding?.status === 'resolved' && required.has(finding.checkId)) for (const key of ['before', 'retest', 'regression']) if (typeof finding?.[key] === 'string') referenced.add(finding[key]);
  for (const [i, record] of observations.entries()) {
    const id = record?.id;
    if (typeof id !== 'string' || !referenced.has(id)) errors.push('unaccounted-observation:' + (typeof id === 'string' && /^[a-z0-9][a-z0-9._-]{0,127}$/.test(id) ? id : i));
  }
  return [...new Set(errors)].sort();
}
