# Free tools for the warm channels

Two spreadsheets to give away before asking for anything, one per test. The
[outreach review](../../reviews/2026-12-14-outreach-effectiveness.md#4-channels-beyond-cold-email) recommends one
per test. Its job is to give a podcast host, a group admin or a follow-up note something worth passing on. Each sheet
is useful on its own, without Autoshed or any app; the only mention is a footer line naming Autoshed and
`autoshed.app`.

| File | For | What it does |
|---|---|---|
| [`organizer-returns-tracker.xlsx`](organizer-returns-tracker.xlsx) | Professional organizers ([Bowerkeep test](../../tests/2026-12-organizer-ledger-test-plan.md)) | One row per item bought for a client: client, item, store, date, quantity and cost, the card paid with, where the receipt is, return-by date (from each store's window), keep or return, returned on, refund and the card it went back to. Rows turn amber when a return is due soon and red when it's overdue. A refund check flags a missing refund, an amount that differs and a refund to a different card. A client-totals tab gives spent, refunded, net to bill and what's still to return. |
| [`sitter-holiday-slot-planner.xlsx`](sitter-holiday-slot-planner.xlsx) | Pet sitters and dog walkers ([January test](../../tests/2026-12-petsitter-waitlist-test-plan.md)) | Busy days with a visit limit for each, clients (regular or not, client since), and holiday requests. A priority rule the sitter sets (points for regulars and years as a client, then whoever asked first) ranks the requests for each date and shows who fits in the day. A slot board shows free visits per day and who is next in line when someone cancels. |

Both open with a printable "How to use" tab. White columns are filled in by the user, shaded columns are formulas,
and the grey italic rows are examples to delete. They work in Excel, Google Sheets and LibreOffice. The slot board's
"next in line" column uses `MINIFS`, so it needs Excel 2019 or later (or Microsoft 365).

## How they're used now

Zach shares them by hand in the warm-channel notes (attached or on request) until they are hosted. No email gate, no
sign-up and no tracking inside the files.

## Later: hosting on the test pages

Putting each sheet on its test page, as a plain download with a download count and no email gate, is a later build
step in the app repos. It isn't part of this folder. Until then there is no download count; what counts is who asks
for the sheet or passes it on.

## Rebuilding

The workbooks are built by a script and checked by recalculating them in Excel (Windows, with Excel installed). Run
these from the repository root.

Build both files with formulas into a scratch folder:

```powershell
python docs\outreach\free-tools\build\build_tools.py "$env:TEMP\autoshed-free-tools"
```

Open each in Excel, recalculate and save a copy with values, so viewers that don't calculate still show results:

```powershell
foreach ($n in "organizer-returns-tracker","sitter-holiday-slot-planner") { & docs\outreach\free-tools\build\recalc.ps1 -In "$env:TEMP\autoshed-free-tools\$n.xlsx" -Out "$env:TEMP\autoshed-free-tools\$n.calc.xlsx" }
```

Scan every cell for formula errors and check the example rows' results:

```powershell
python docs\outreach\free-tools\build\check.py "$env:TEMP\autoshed-free-tools"
```

Copy them here with neutral document properties:

```powershell
python docs\outreach\free-tools\build\finalize.py "$env:TEMP\autoshed-free-tools\organizer-returns-tracker.calc.xlsx" docs\outreach\free-tools\organizer-returns-tracker.xlsx "Client purchase and returns tracker"
```

```powershell
python docs\outreach\free-tools\build\finalize.py "$env:TEMP\autoshed-free-tools\sitter-holiday-slot-planner.calc.xlsx" docs\outreach\free-tools\sitter-holiday-slot-planner.xlsx "Holiday slot planner for pet sitters"
```

The example dates in the returns tracker are relative to the day it was built, so its colours change as time passes.
