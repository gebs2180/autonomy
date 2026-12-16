"""Read Excel-recalculated copies and check for errors and expected example values."""
import datetime as dt
import sys
from openpyxl import load_workbook

d = sys.argv[1]
ERR = ("#REF!", "#VALUE!", "#NAME?", "#DIV/0!", "#N/A", "#NUM!", "#NULL!", "#CALC!", "#SPILL!")
ok = True


def scan(wb, name):
    global ok
    n = 0
    for ws in wb.worksheets:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and c.value in ERR:
                    print("ERROR", name, ws.title, c.coordinate, c.value)
                    ok = False
                n += 1
    print(name, "cells scanned", n)


def expect(label, got, want):
    global ok
    good = (abs(got - want) < 0.005) if isinstance(want, float) else got == want
    print(("ok  " if good else "FAIL"), label, repr(got), "want", repr(want))
    ok = ok and good


wb = load_workbook(f"{d}/organizer-returns-tracker.calc.xlsx", data_only=True)
scan(wb, "tracker")
p = wb["Purchases"]
expect("G2 total", p["G2"].value, 77.94)
# The example purchase dates are relative to the build day, so work out the expected status from them.
left = (p["D2"].value.date() + dt.timedelta(days=30) - dt.date.today()).days
want_p2 = "Overdue" if left < 0 else ("Due soon" if left <= 7 else "Open")
expect("K2 return by", p["K2"].value.date(), p["D2"].value.date() + dt.timedelta(days=30))
expect("P2 status", p["P2"].value, want_p2)
expect("P3 status", p["P3"].value, "Kept")
expect("P4 status", p["P4"].value, "Returned")
expect("Q4 refund check", p["Q4"].value, "Different card")
expect("P5 empty", p["P5"].value in (None, ""), True)
s = wb["Client totals"]
expect("spent", s["B2"].value, 141.94)
expect("refunded", s["C2"].value, 30.0)
expect("net", s["D2"].value, 111.94)
expect("to return", s["E2"].value, 77.94)
expect("overdue", s["F2"].value, 1 if want_p2 == "Overdue" else 0)
expect("due soon", s["G2"].value, 1 if want_p2 == "Due soon" else 0)

wb = load_workbook(f"{d}/sitter-holiday-slot-planner.calc.xlsx", data_only=True)
scan(wb, "planner")
c = wb["Clients"]
expect("Parks score", c["F2"].value, 140)
expect("Ortiz score", c["F3"].value, 110)
expect("new score", c["F4"].value, 0)
expect("Lees score", c["F5"].value, 20)
r = wb["Requests"]
expect("new place", r["H2"].value, 3)
expect("Parks place", r["H3"].value, 1)
expect("Lees place", r["H4"].value, 2)
expect("Ortiz place (cancelled)", r["H5"].value in (None, ""), True)
expect("new fits", r["I2"].value, "Fits")
expect("Parks booked", r["I3"].value, "Booked")
expect("Lees booked", r["I4"].value, "Booked")
expect("key", r["M2"].value, "46746|3")
b = wb["Slot board"]
xmas_row = [row for row in range(2, 12) if b[f"B{row}"].value == "Christmas Day"][0]
expect("xmas confirmed", b[f"D{xmas_row}"].value, 4)
expect("xmas free", b[f"E{xmas_row}"].value, 1)
expect("xmas waiting", b[f"F{xmas_row}"].value, 1)
expect("xmas next", b[f"G{xmas_row}"].value, "Example: new family")
expect("memorial next", b["G2"].value in (None, ""), True)
print("ALL OK" if ok else "FAILURES")
sys.exit(0 if ok else 1)
