# Closed backlog — 2026

Closed records, moved from the [active backlog](../BACKLOG.md) with their full history. Dated evidence, not current status.

<!-- archive-recap:start -->
## Weekly closure recaps

Closed records in this archive, grouped by closing date (Monday–Sunday). Links open the first section for that week; current status stays in the active backlog.

| Closing week | Features closed | Bugs closed |
|---|---:|---:|
| [2026-12-28 – 2027-01-03](#archive-week-2026-12-28) | 1 | 1 |
| [2026-12-21 – 2026-12-27](#archive-week-2026-12-21) | 3 | 0 |
| [2026-12-14 – 2026-12-20](#archive-week-2026-12-14) | 1 | 0 |
<!-- archive-recap:end -->

<a id="archive-week-2026-12-14"></a>
## Closed 2026-12-16

### F-003

**Reconcile Harness 14.2.1 -> 14.2.2**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟡 Medium |

💻 **→ Human action required: No**<br />Closed 2026-12-16: Closing sweep 2026-12-16: every step closed (F-003-T01), each with its own dated evidence; PRs #2, #3, merged on green CI.

| | |
|---|---|
| **Issue** | Harness v14.2.2 (2026-12-14) is a patch released at agent speed: the copied tools/merge-when-green.mjs regenerates the archive recap in a merge train (B-177, which broke Bricks train #384). This repository is on 14.2.1. |
| **Reproduce** | node tools/check-harness.mjs lists the copied file to update |
| **Check** | check-harness --strict matches v14.2.2; checks and CI green. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-16: Closing sweep 2026-12-16: every step closed (F-003-T01), each with its own dated evidence; PRs #2, #3, merged on green CI. 2026-12-14: F-003-T01 copies the file and moves the stamp.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

<a id="archive-week-2026-12-21"></a>
## Closed 2026-12-21

### F-004

**Reconcile Harness 14.2.2 -> 14.9.0**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-21: Closed 2026-12-21 (closing sweep): PR #7 merged 2026-12-20 on green CI (push run on main green); check-harness --strict matches v14.9.0 on main 6680f68.

| | |
|---|---|
| **Issue** | Harness template is at v14.9.0 (14.3-14.9: Claude Code guard refuses an unbriefed agent/PR update/manual merge, worktree sweep and free-disk guard, note and style-entry files, newer-push CI cancel, records-only trains and the F-154 closing rule). Blocks is on 14.2.2; check:freshness reports copied files to update and adapted pages to reconcile. |
| **Reproduce** | node tools/reconcile-preview.mjs --template=../project-harness lists the copy updates and adapted-file reviews; npm run check:freshness reports the template release. |
| **Check** | node tools/check-harness.mjs --strict matches v14.9.0; .harness.json version is 14.9.0; check:fast, typecheck, test, build and check:pack green; CI green. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-21: Closed 2026-12-21 (closing sweep): PR #7 merged 2026-12-20 on green CI (push run on main green); check-harness --strict matches v14.9.0 on main 6680f68. 2026-12-20: opened; first step F-004-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Opened | 2026-12-20 |
| Verification | Pending |
| Reviewed | 2026-12-20 |

</details>

---

### F-005

**Periodic full audit 2026-12-20**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟡 Medium |

💻 **→ Human action required: No**<br />Closed 2026-12-21: Closed 2026-12-21 (closing sweep): PR #9 merged 2026-12-20 on green CI; check:audits reports all eight areas fresh from docs/audits/2026-12-20-full.md; findings tracked under F-002-T02, F-001-T07, F-001-T08.

| | |
|---|---|
| **Issue** | check:audits comes due on the 7-day interval; the baseline audit was 2026-12-16. A fresh full audit of all eight areas is due, reflecting the harness 14.9.0 reconcile. |
| **Reproduce** | npm run check:audits reports the audit stale; node tools/check-freshness.mjs lists the audit age. |
| **Check** | docs/audits/2026-12-20-full.md and its .audit.json cover all eight areas with evidence and limits; check:audits passes; findings tracked under owning IDs. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-21: Closed 2026-12-21 (closing sweep): PR #9 merged 2026-12-20 on green CI; check:audits reports all eight areas fresh from docs/audits/2026-12-20-full.md; findings tracked under F-002-T02, F-001-T07, F-001-T08. 2026-12-20: opened; first step F-005-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Opened | 2026-12-20 |
| Verification | Pending |
| Reviewed | 2026-12-20 |

</details>

---

### F-002

**Baseline audit and first token, architecture and skills reviews**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟡 Medium |

💻 **→ Human action required: No**<br />Closed 2026-12-21: Closed 2026-12-21: F-002-T01 (PR #6, baseline audit and reviews) and F-002-T02 (PR #13; Dependabot security updates enabled, CodeQL default setup configured, first run https://github.com/voidbrain/blocks/actions/runs/50811527330) closed on green CI; no step remains.

| | |
|---|---|
| **Issue** | check:freshness reports every audit area due and the token, architecture and skills reviews missing: Blocks was created on 2026-12-14 with no audit; audit.enforce is off until a baseline exists. |
| **Reproduce** | npm run check:freshness |
| **Check** | A full baseline audit report and manifest under docs/audits, the three reviews under docs/reviews, audit.enforce turned on; check:freshness prints none of these warnings. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-21: Closed 2026-12-21: F-002-T01 (PR #6, baseline audit and reviews) and F-002-T02 (PR #13; Dependabot security updates enabled, CodeQL default setup configured, first run https://github.com/voidbrain/blocks/actions/runs/50811527330) closed on green CI; no step remains. 2026-12-16: F-002-T01 implemented on branch queue/x1k-1216, PR #6 (audit docs/audits/2026-12-16-full.md, reviews under docs/reviews/, audit and coverage enforcement on); next F-002-T02, owner: Dependabot security updates and code scanning, as in Bricks.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

<a id="archive-week-2026-12-28"></a>
## Closed 2026-12-30

### B-001

**README names the harness release by link, not by number**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. No test: a document only. B-001-T01: README.md:33 links .harness.json and names no version. No test: a document only.

| | |
|---|---|
| **Issue** | README.md says project-harness 14.9.0; .harness.json has 14.13.0. |
| **Reproduce** | Read README.md beside the code, npm and the step records on origin/main (2026-12-23). |
| **Check** | README links .harness.json and names no harness version. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. No test: a document only. B-001-T01: README.md:33 links .harness.json and names no version. No test: a document only. 2026-12-22: opened; first step B-001-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#18](https://github.com/voidbrain/blocks/pull/18) |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### F-006

**A PR that changes only records skips the heavy CI steps**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. F-006-T01: one run of each kind: 51304698791 (#21, records only: the type check, build, tests and coverage table skipped, "check" reported) and 52624948788 (#24, code: everything ran).

| | |
|---|---|
| **Issue** | CI runs every step on every PR (0.5 min, 1 job, median of eight runs on 2026-12-22), also when only records changed: the verification planner is off here. Owner 2026-12-22 in chat, about running only the tests a change needs: "shouldnt have been already ??", then "on on all". |
| **Reproduce** | Open a PR that changes only docs/work/**: every test step runs. |
| **Check** | A records-only PR skips the heavy steps, says so in the job summary and still reports every check under its own name; any other change, a train, a push to main and a failed plan run everything. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. F-006-T01: one run of each kind: 51304698791 (#21, records only: the type check, build, tests and coverage table skipped, "check" reported) and 52624948788 (#24, code: everything ran). 2026-12-22: opened; first step F-006-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#15](https://github.com/voidbrain/blocks/pull/15); [#17](https://github.com/voidbrain/blocks/pull/17) |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---
