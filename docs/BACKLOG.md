# Blocks backlog

Current work ledger, reviewed 21 December 2026 against main `3aaf9bb`. Reconciled to main after #4 (closing sweep), #5 (F-001-T05/T06 closed, web-push 0.1.0 published) and #6 (F-002-T01 baseline audit, reviews, enforcement), all merged on green CI. Closed step F-002-T01 (derived closing); F-002 stays open for F-002-T02 (owner).
[Areas](areas.json) · [Rules](BACKLOG-RULES.md) · [Archive](archive/README.md) · [Reading the records](#how-to-use-this-file).

<!-- totals:start -->
**Remaining effort:** 4 h across 5 open steps of 4 features. Generated from the task files.
<!-- totals:end -->

## Work items

Bugs (B-) and features (F-) in one list, most urgent first.

### <a id="f-001"></a>[✨ F-001](#top)

**@voidbrain/web-push**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.75 h | — | — | 🤖 | 🧑‍🔧 | — |

🧑 **→** Next: from tasks.

| | |
|---|---|
| **Issue** | NERV (src/push.ts) and Grover (F-008-T07) both need the Web Push protocol: VAPID keys and header, the subject check, RFC 8291 encryption, the POST and its result. Owner decision on Grover:F-008-T09 (2026-12-14): "a. you create blocks"; design in Grover docs/decisions/web-push-shared-code.md (Grover#155). The package holds only the shared protocol half; subject is required (NERV B-134's Apple fix included). |
| **Reproduce** | Grover cannot import NERV's push code; a copy would miss the next fix like NERV B-134. |
| **Check** | @voidbrain/web-push 0.1.0 is on public npm with provenance, built JS and .d.ts only; its tests pass the RFC 8291 Section 5 vector, VAPID signature, subject and send cases in CI; a fresh-context security review found nothing open. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-001-t07"></a>F-001-T07 — Move publishing to npm trusted publishing and delete NPM&#95;TOKEN | — | 0 h | 0.5 h | Planned | releases | PR #5 recorded |
| 🟢 Small | <a id="f-001-t08"></a>F-001-T08 — Branch protection and required check on main, as in Bricks (owner decision) | — | 0 h | 0.25 h | Planned | maintenance | — |
| 🟢 Small | **Total** | — | 0 h (0 of 8 steps recorded) | 0.75 h | 6 of 8 completed | | |

<details><summary>Done steps (6)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-001-t01"></a>F-001-T01 — Package scaffold and failing tests (RFC 8291 vector, NERV push tests) | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t02"></a>F-001-T02 — Port the protocol code from NERV src/push.ts with a required subject | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t03"></a>F-001-T03 — Fresh-context security and crypto review of the package | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t04"></a>F-001-T04 — Release workflow: publish a package on a &lt;name&gt;@x.y.z tag with NPM&#95;TOKEN | — | 0 h | Completed | PR #1 opened; PR #4 closing sweep 2026-12-16 |
| — | <a id="f-001-t05"></a>F-001-T05 — Owner adds the NPM&#95;TOKEN repository secret | — | 0 h | Completed | PR #5 recorded |
| — | <a id="f-001-t06"></a>F-001-T06 — First publish of @voidbrain/web-push 0.1.0 (owner OK in chat) | — | 0 h | Completed | PR #5 recorded |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-001.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-001-T01: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T02: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T03: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T04: PR #1 opened; PR #4 closing sweep 2026-12-16 · F-001-T05: PR #5 recorded · F-001-T06: PR #5 recorded · F-001-T07: PR #5 recorded. — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---
### <a id="f-002"></a>[✨ F-002](#top)

**Baseline audit and first token, architecture and skills reviews**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-002-T02 — Dependabot security updates and code scanning on, as in Bricks (owner: repository settings) (Planned).

| | |
|---|---|
| **Issue** | check:freshness reports every audit area due and the token, architecture and skills reviews missing: Blocks was created on 2026-12-14 with no audit; audit.enforce is off until a baseline exists. |
| **Reproduce** | npm run check:freshness |
| **Check** | A full baseline audit report and manifest under docs/audits, the three reviews under docs/reviews, audit.enforce turned on; check:freshness prints none of these warnings. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-002-t02"></a>F-002-T02 — Dependabot security updates and code scanning on, as in Bricks (owner: repository settings) | — | 0 h | 0.25 h | Planned | maintenance | PR #6 recorded (audit finding 1) |
| 🟢 Small | **Total** | — | 0 h (0 of 2 steps recorded) | 0.25 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-002-t01"></a>F-002-T01 — Baseline full audit, the three reviews, and audit and coverage enforcement on | — | 0 h | Completed | PR #6 implements (queue X1K); PR #8 derived closing 2026-12-21 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-002.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-002-T01: PR #6 implements (queue X1K); PR #8 derived closing 2026-12-21 · F-002-T02: PR #6 recorded (audit finding 1). — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---
### <a id="f-004"></a>[✨ F-004](#top)

**Reconcile Harness 14.2.2 -> 14.9.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: F-004-T01 — Reconcile copied and adapted files to v14.9.0 and move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness template is at v14.9.0 (14.3-14.9: Claude Code guard refuses an unbriefed agent/PR update/manual merge, worktree sweep and free-disk guard, note and style-entry files, newer-push CI cancel, records-only trains and the F-154 closing rule). Blocks is on 14.2.2; check:freshness reports copied files to update and adapted pages to reconcile. |
| **Reproduce** | node tools/reconcile-preview.mjs --template=../project-harness lists the copy updates and adapted-file reviews; npm run check:freshness reports the template release. |
| **Check** | node tools/check-harness.mjs --strict matches v14.9.0; .harness.json version is 14.9.0; check:fast, typecheck, test, build and check:pack green; CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-004-t01"></a>F-004-T01 — Reconcile copied and adapted files to v14.9.0 and move the stamp | — | 0 h | 1 h | Implemented; verification pending | maintenance | PR #7 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-004.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-004-T01: PR #7 recorded. — |
| Opened | 2026-12-20 |
| Verification | Pending |
| Reviewed | 2026-12-20 |

</details>

---
### <a id="f-005"></a>[✨ F-005](#top)

**Periodic full audit 2026-12-20**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | — | — | 🤖 | — | — |

💻 **→** Next: F-005-T01 — Full audit of all eight areas; dated report and manifest; findings under owning IDs (Implemented; verification pending).

| | |
|---|---|
| **Issue** | check:audits comes due on the 7-day interval; the baseline audit was 2026-12-16. A fresh full audit of all eight areas is due, reflecting the harness 14.9.0 reconcile. |
| **Reproduce** | npm run check:audits reports the audit stale; node tools/check-freshness.mjs lists the audit age. |
| **Check** | docs/audits/2026-12-20-full.md and its .audit.json cover all eight areas with evidence and limits; check:audits passes; findings tracked under owning IDs. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-005-t01"></a>F-005-T01 — Full audit of all eight areas; dated report and manifest; findings under owning IDs | — | 0 h | 2 h | Implemented; verification pending | maintenance | PR #9 recorded |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-005.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-005-T01: PR #9 recorded. — |
| Opened | 2026-12-20 |
| Verification | Pending |
| Reviewed | 2026-12-20 |

</details>

---

## How to use this file

| Status | Requirements | Next statuses and conditions | Priority cue |
|---|---|---|---|
| **🔴 Open** | Reproducible bug or agreed capability; scope and next action recorded. | - **Investigate** if cause/scope is uncertain<br>- **Implemented** when code is complete<br>- **Blocked** if a named dependency prevents progress<br>- **Closed** if cancelled/superseded, with reason. | Coloured |
| **🟠 Investigate** | Report and unanswered question recorded; next diagnostic identified. | - **Open** when scope/cause is established<br>- **Implemented** when fixed<br>- **Blocked** if evidence/dependency is unavailable<br>- **Closed** if duplicate/not reproducible after documented investigation, with reason. | Coloured |
| **🟡 Implemented** | Code exists; required verification remains pending. | - **Verified** when all acceptance checks pass (automated ones: the merged PR's green CI run)<br>- Open or Investigate if a check fails<br>- **Blocked** if a required check cannot proceed. | Coloured |
| **🟢 Verified** | All acceptance checks passed; date, method and evidence recorded, including human/device checks when required. | - **Closed** when no action remains and resolution is recorded<br>- **Open** or **Investigate** if new evidence invalidates verification. Do not leave completed items here indefinitely. | Coloured |
| **🟣 Blocked** | Specific blocker, affected work/check and resume condition recorded. | - Return to **Open**, **Investigate** or **Implemented** when unblocked<br>- **Verified** only after all checks pass<br>- **Closed** if cancelled/superseded, with reason. | Grey ◻️ |
| **🔵 Closed** | Resolution recorded and item archived. | - **Open** or **Investigate** if reopened by new evidence<br>Retain ID, original Opened date and historical closure record. | Grey ◻️ |

Follow [Backlog rules](BACKLOG-RULES.md) for updating records, reconciling PR/CI evidence, stale-state review, closure/archiving, human dependencies and table validation. Preserve stable IDs and existing user edits.

Each item shows its ID and title, a summary table (status with its colour, priority, effort size; with source-owned records also remaining time, Depends on, Unlocks and Procedures and Decisions, 🧑 where the record or one of its ready steps waits on that kind of human action), the human or next action, and Issue / Reproduce / Check. Expand the closed details for next actions, estimate rationale, PR history, dates and verification. Effort, from the remaining agent hours (owner time apart): 🟢 Small ≤1 h · 🟡 Medium ≤4 h · 🔴 Large ≤8 h · 🟣 Very large more; work still estimated in days: 🟢 Small ≤1 day · 🟡 Medium 2–3 days · 🔴 Large ≥4 days. Status and verification evidence describe progress; effort is an estimate of work still required. A `---` line ends every item.
