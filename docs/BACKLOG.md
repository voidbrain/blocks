# Blocks backlog

Current work ledger, reviewed 22 December 2026 against main `1e57337`. Closing sweep #16, records only: #14 merged on green CI (F-002 closed, NPM_TOKEN deleted by the owner); no step closed.
[Areas](areas.json) · [Rules](BACKLOG-RULES.md) · [Archive](archive/README.md) · [Reading the records](#how-to-use-this-file).

<!-- totals:start -->
**Remaining effort:** 0.5 h across 4 open steps of 2 features. Generated from the task files.
<!-- totals:end -->

## Work items

Bugs (B-) and features (F-) in one list, most urgent first.

### <a id="f-001"></a>[✨ F-001](#top)

**@voidbrain/web-push**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-001-T07, agent: the first release through npm trusted publishing must succeed (NPM_TOKEN deleted by the owner 2026-12-21, so no token fallback); check that run's publish log (`--loglevel verbose`, .github/workflows/release.yml:139) shows the OIDC publish, then close the step.

| | |
|---|---|
| **Issue** | NERV (src/push.ts) and Grover (F-008-T07) both need the Web Push protocol: VAPID keys and header, the subject check, RFC 8291 encryption, the POST and its result. Owner decision on Grover:F-008-T09 (2026-12-14): "a. you create blocks"; design in Grover docs/decisions/web-push-shared-code.md (Grover#155). The package holds only the shared protocol half; subject is required (NERV B-134's Apple fix included). |
| **Reproduce** | Grover cannot import NERV's push code; a copy would miss the next fix like NERV B-134. |
| **Check** | @voidbrain/web-push 0.1.0 is on public npm with provenance, built JS and .d.ts only; its tests pass the RFC 8291 Section 5 vector, VAPID signature, subject and send cases in CI; a fresh-context security review found nothing open. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-001-t07"></a>F-001-T07 — Move publishing to npm trusted publishing and delete NPM&#95;TOKEN | — | 0 h | 0.25 h | Implemented; verification pending | releases | PR #5 recorded; PR #11 records; PR #13 OIDC release.yml; PR #14 records: owner deleted NPM&#95;TOKEN 2026-12-21, F-002 closed; PR #16 closing sweep 2026-12-22; PR #26 read on main |
| 🟢 Small | **Total** | — | 0 h (0 of 9 steps recorded) | 0.25 h | 8 of 9 completed | | |

<details><summary>Done steps (8)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-001-t01"></a>F-001-T01 — Package scaffold and failing tests (RFC 8291 vector, NERV push tests) | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t02"></a>F-001-T02 — Port the protocol code from NERV src/push.ts with a required subject | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t03"></a>F-001-T03 — Fresh-context security and crypto review of the package | — | 0 h | Completed | PR #1 opened; PR #3 derived closing 2026-12-16 |
| — | <a id="f-001-t04"></a>F-001-T04 — Release workflow: publish a package on a &lt;name&gt;@x.y.z tag with NPM&#95;TOKEN | — | 0 h | Completed | PR #1 opened; PR #4 closing sweep 2026-12-16 |
| — | <a id="f-001-t05"></a>F-001-T05 — Owner adds the NPM&#95;TOKEN repository secret | — | 0 h | Completed | PR #5 recorded |
| — | <a id="f-001-t06"></a>F-001-T06 — First publish of @voidbrain/web-push 0.1.0 (owner OK in chat) | — | 0 h | Completed | PR #5 recorded |
| — | <a id="f-001-t08"></a>F-001-T08 — Branch protection and required check on main, as in Bricks (owner decision) | — | 0 h | Completed | PR #11 records |
| — | <a id="f-001-t09"></a>F-001-T09 — Agent rules no longer mention the deleted npm token | — | 0 h | Completed | PR #22 opened by NERV from coding/f-001-t09-49318c6a; PR #26 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-001.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-001-T01: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T02: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T03: PR #1 opened; PR #3 derived closing 2026-12-16 · F-001-T04: PR #1 opened; PR #4 closing sweep 2026-12-16 · F-001-T05: PR #5 recorded · F-001-T06: PR #5 recorded · F-001-T07: PR #5 recorded; PR #11 records; PR #13 OIDC release.yml; PR #14 records: owner deleted NPM&#95;TOKEN 2026-12-21, F-002 closed; PR #16 closing sweep 2026-12-22; PR #26 read on main · F-001-T08: PR #11 records · F-001-T09: PR #22 opened by NERV from coding/f-001-t09-49318c6a; PR #26 read on main. [#20](https://github.com/voidbrain/blocks/pull/20); [#21](https://github.com/voidbrain/blocks/pull/21) |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---
### <a id="f-007"></a>[✨ F-007](#top)

**Reconcile 🦺 Harness 14.9.0 to 14.13.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-007-T05 — Harness 18.2.0 and 18.3.0: written instructions are counted, the lander can ask first, the switches have their own job (Implemented; verification pending).

| | |
|---|---|
| **Issue** | 🦺 Harness 14.13.0 is out: a safer lander and sweep, claims recovered before they expire, records-only PRs that skip the heavy CI steps. Blocks is on 14.9.0. |
| **Reproduce** | npm run check:freshness lists the template files changed since v14.9.0. |
| **Check** | check-harness --strict matches v14.13.0: every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; checks and CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-007-t05"></a>F-007-T05 — Harness 18.2.0 and 18.3.0: written instructions are counted, the lander can ask first, the switches have their own job | — | 0 h | 0.25 h | Implemented; verification pending | maintenance | PR #27 built |
| 🟢 Small | <a id="f-007-t06"></a>F-007-T06 — Harness 18.4.0 and 18.5.0: dropped errors, fixed waits and names that do not exist are counted, a repair answers eight lines | — | 0 h | 0 h | Implemented; verification pending | maintenance | PR #29 built |
| 🟢 Small | <a id="f-007-t07"></a>F-007-T07 — Harness 18.6.0: every pull request says what it repairs, check:fast is complete, and the tests run once a week on another day | — | 0 h | 0 h | Implemented; verification pending | maintenance | — |
| 🟢 Small | **Total** | — | 0 h (0 of 7 steps recorded) | 0.25 h | 4 of 7 completed | | |

<details><summary>Done steps (4)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-007-t01"></a>F-007-T01 — Copy the changed files from v14.13.0, reconcile the adapted ones and move the stamp | — | 0 h | Completed | PR #26 read on main |
| — | <a id="f-007-t02"></a>F-007-T02 — Harness 14.13.0 to 14.14.0: cleaning up worktrees loses no commit | — | 0 h | Completed | PR #26 read on main |
| — | <a id="f-007-t03"></a>F-007-T03 — Harness 14.14.0 to 17.0.1: a package's own rules are checked, and no check is off | — | 0 h | Completed | PR #23 built; PR #26 read on main |
| — | <a id="f-007-t04"></a>F-007-T04 — Harness 18.0.1: procedure pages and findings have answers, heavy runs wait their turn | — | 0 h | Completed | PR #24 built; PR #25 derived closing 2026-12-30 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-007.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-007-T01: PR #26 read on main · F-007-T02: PR #26 read on main · F-007-T03: PR #23 built; PR #26 read on main · F-007-T04: PR #24 built; PR #25 derived closing 2026-12-30 · F-007-T05: PR #27 built · F-007-T06: PR #29 built. [#17](https://github.com/voidbrain/blocks/pull/17); [#19](https://github.com/voidbrain/blocks/pull/19); [#30](https://github.com/voidbrain/blocks/pull/30) |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-31 |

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
