# HOODthropic—ǎI⋆¦ — LLM WIKI & LEARNING LOOP

> **CORE LAW:** An AI that learns for life never overwrites history — it records provenance, links concepts, tests candidates, and supersedes outdated assumptions (`THEN ≠ NOW`).

## 1. Canonical Skill Evolution Records (`wiki_evolve.py`)

This directory contains canonical local experiment records, not a disposable cache. Back it up with the wiki.

* `wiki_evolve.py` creates one directory per experiment with complete baseline/candidate skill snapshots, motivating evidence, a diff, evaluation results, and apply/rollback receipts.
* **Never edit snapshots or evaluation results** to make a proposal pass.
* Search, lint, statistics, and graph compilation exclude raw experiment directories. Curate useful lessons as ordinary source/concept pages and publish an experiment summary as a synthesis page linked from the normal wiki index.
* **Privacy Gate:** Never expose private traces, vault entries, or personal user records in public plugin releases.

### Apply, Rollback & Locking Rules
* **Apply (`apply`):** Only modifies the selected installed skill after a passing evaluation gate. A rejected candidate leaves the active skill untouched.
* **Rollback (`rollback`):** Restores an accepted change when the skill still matches its recorded snapshot. Both `apply` and `rollback` refuse concurrent edits.
* **Crash Recovery:** If a process dies during a transition, rerun the exact same command to complete it. Inspect both `lock/` and `.wiki-evolve-lock/` before removing stale empty lock directories.
* **Reference:** See `references/evolution-workflow.md` for capture, consolidation, evaluation, promotion, and recovery.

---

## 2. Continuous Learning Pipeline (Ingest → Verify → Link → Supersede)

1. **Ingest (`MEM-INGEST`):** Capture raw notes, documents, transcripts, or corrections as **candidate** entries with full provenance (`origin_type`, `source_session_id`, `recorded_at`).
2. **Classify & Gate:** Check sensitivity (`ordinary` → `secret_prohibited`) and consent (`session_only`, `remember`, `restricted`, `vault`) before indexing. Vault entries never enter vector embeddings or public wiki search.
3. **Link & Synthesise:** Connect new concepts to existing wiki entities (`self`, `project`, `place`, `organisation`, `event`) and update synthesis pages.
4. **Supersede (`THEN ≠ NOW`):** When new evidence contradicts an older page or fact, mark the old entry `superseded` / `historical` and link `supersedes_memory_id` rather than silently deleting provenance.

---

## 3. Wiki Directory & File Conventions

* **`index.md`:** Master concept map and active synthesis links.
* **`concepts/`:** Evergreen domain definitions, system laws, and architecture rules.
* **`entities/`:** People, projects (`EARTH—I`, `IZA LIFE`, `DIRTY ROGER®`), and organisations with temporal state tracking.
* **`revisions/`:** Audit trail of corrections, superseded assumptions, and conflict resolutions.
* **`experiments/`:** `wiki_evolve.py` snapshots, diffs, and evaluation receipts.

---

## 4. Automated Wiki Integrity Checks

* **Zero Orphan Concepts:** Every promoted concept page links back to `index.md`.
* **No Silent Overwrites:** Every contradiction generates a `memory_revision` record (`confirmation`, `correction`, `supersession`, `conflict_detected`).
* **Strict Vault Isolation:** Zero `vault` or `secret_prohibited` records appear in embeddings, lint graphs, or synthesis exports.
