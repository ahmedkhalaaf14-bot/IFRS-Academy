# IFRS Academy 4.0 development checklist

2026-12-16 — Preview 11 baseline. Preserve existing storage keys, 42 IAS16 lessons and 14 cases, approved visual layout and page curl.

- [x] Fix study timer drift under background throttling using elapsed wall-clock time; JavaScript syntax parsed successfully.
- [ ] Verify timer and reader in actual browser and deployed Pages.
- [ ] Audit storage and migration, autosave and recovery.
- [ ] Reader search, notes, bookmarks, highlights and accessibility.
- [ ] Exam timing, marking, review and autosave.
- [ ] Spaced repetition and analytics.
- [ ] Offline and lazy loading; architecture and security audit.
- [ ] Audit IAS16 against accessible BPP sources and current ACCA syllabus; deepen original bilingual examples and cases.
- [ ] Final regression tests and deployment verification.

No IAS20 expansion before explicit approval. No browser or source-book verification claimed in this round.

- [x] Implement IAS16 bilingual full-lesson search, local bookmarks and per-lesson notes; syntax parsed. Browser verification pending; highlights/accessibility audit still open.

- [x] Add local self-marking for all 14 IAS16 cases (198 available marks), validation, assessed-mark summary and answer save feedback. Syntax passed; timed exam and browser verification pending.

- Preview 19: all 14 IAS16 cases selectable in timed exam; duration proportional to marks, prior attempt archived, self-assessment maximum follows selected case. JS syntax checked; browser and deployment verification pending. Archive review UI and full mock still pending.

- 2026-12-16: archived exam review now exposes saved answer, bilingual question/model answer and marking guide; failed score writes restore prior in-memory score. Syntax parsed successfully. Browser and deployment verification still pending.

- 2026-12-16: exam start restores previous in-memory attempt on failed persistence and attempts archive rollback; manual submission reports failed persistence instead of showing successful submission. Syntax parsed. Browser/storage fault injection and deployment pending; rollback is best effort, not atomic.

- 2026-12-16: weekly schedule validates individual saved entries, enforces Friday rest, validates clock ranges and retains prior plan on storage write failure. JavaScript syntax parsed; browser and deployment verification pending. Existing storage key retained.

- 2026-12-16: mobile More menu now links its controlled panel, focuses first enabled item on open, restores focus on Escape/selection, and preserves disabled state. Browser keyboard and deployment verification pending; no storage changes.

- 2026-12-17: release check uses a 12-second abort timeout; accepting an update now preserves the current URL, existing query parameters and fragment. Commit 201c553. Browser, syntax and deployment verification remain pending.
- Official ACCA December 2026–June 2027 scope confirmed IAS16 is examinable: https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf ; study guide https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf . Detailed lesson mapping and BPP audit remain pending.

- 2026-12-17: release notice clears after a valid server response no longer advertises a newer release; live status is separated from the interactive update button. Commit 4f72cd0. Script cache key updated. Syntax/browser verification pending; public Pages URL could not be retrieved by web lookup. No storage or IAS16 content changes.

- 2026-12-17: added Node regression tests for release notification, reader URL preservation, rollback and malformed release values (`node --test tests/release-check.test.cjs`), commit c2a17ce. Test execution and real browser verification pending; no production or storage changes.

- 2026-12-17: corrected all three case-answer locators in `.github/workflows/ias16-browser.yml` to exclude personal lesson notes, retaining the 14-case assertion. Test-only commit f07cfae; full CI result and Pages deployment still pending. No application or storage changes.

- 2026-12-17: Chromium acceptance passed on both locator-fix and checklist commits (runs 50063029108 and 50063060561). Verified workflow covers 42 lessons, 14 case answers, language switching, answer persistence, completion persistence and reader exit without page errors. Added Node release regression tests to acceptance CI in 02397b0; new run pending. Pages live URL lookup failed; deployment remains unverified. Mobile, timed exam and BPP audit remain open.

- 2026-12-17: combined Node release regression and Chromium acceptance workflow succeeded on e46be88 (run 50074898077). Added isolated 390×844 touch/mobile reader entry, lesson count and exit acceptance checks in e0e03a6; execution pending. This does not yet test mobile More navigation or layout overflow. Public Pages URL remains inaccessible to verification; no application/storage changes.

- 2026-12-17: mobile reader smoke test and existing desktop/Node tests passed (run 50087589686, job 154424794717). Added mobile More menu visibility, expanded state, first enabled item focus and Escape focus restoration assertions in bd481be; execution pending. No production changes. Pages live URL still could not be retrieved; layout overflow, timed exam, study plan and scientific audit remain open.
