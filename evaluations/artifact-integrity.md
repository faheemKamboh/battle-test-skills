# Artifact and ledger integrity

2026-12-02. Node.js 22.16.0 executed 23 assertions against real temporary files, including symlinks, modified bytes, traversal, resource limits and omitted contradictory observations. All matched. Run `node scripts/artifact-integrity.test.mjs` to reproduce on a filesystem that permits symlinks. These tests do not authenticate the observer or the original execution. The protected evidence root is a prerequisite; the module is not designed for a hostile concurrently mutable filesystem. The combined CLI has not yet been executed end to end.

[Raw result](artifact-integrity-results.json) · [Test source](../scripts/artifact-integrity.test.mjs)
