# Closed backlog — 2026

Closed records, moved from the [active backlog](../BACKLOG.md) with their full history. Dated evidence, not current status.

<!-- archive-recap:start -->
## Weekly closure recaps

Closed records in this archive, grouped by closing date (Monday–Sunday). Links open the first section for that week; current status stays in the active backlog.

| Closing week | Features closed | Bugs closed |
|---|---:|---:|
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
