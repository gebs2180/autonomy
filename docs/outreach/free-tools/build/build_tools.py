"""Build the two free outreach tools as .xlsx files.

Usage: python build_tools.py <output-dir>
"""
import datetime as dt
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(sys.argv[1])
ROWS = 300  # rows with formulas ready to fill

FOOTER = "Free template from Autoshed, autoshed.app. Use, copy and change it as you like."

HEAD_FILL = PatternFill("solid", fgColor="1F3A5F")
HEAD_FONT = Font(bold=True, color="FFFFFF")
INPUT_FILL = PatternFill("solid", fgColor="FFFFFF")
CALC_FILL = PatternFill("solid", fgColor="EEF2F6")
EXAMPLE_FONT = Font(italic=True, color="555555")
THIN = Side(style="thin", color="C9D1DB")
BORDER = Border(bottom=THIN)
RED = PatternFill("solid", fgColor="F8D0D0")
AMBER = PatternFill("solid", fgColor="FCE8B2")
GREEN = PatternFill("solid", fgColor="D6EFD8")
GREY = PatternFill("solid", fgColor="E6E6E6")
TITLE = Font(bold=True, size=16, color="1F3A5F")
H2 = Font(bold=True, size=12, color="1F3A5F")
SMALL = Font(size=9, color="666666")
DATE_FMT = "yyyy-mm-dd"
MONEY_FMT = '"$"#,##0.00'


def header(ws, cols, row=1):
    """cols: list of (title, width, kind) where kind is 'in' or 'calc'."""
    for i, (title, width, _kind) in enumerate(cols, start=1):
        c = ws.cell(row=row, column=i, value=title)
        c.fill = HEAD_FILL
        c.font = HEAD_FONT
        c.alignment = Alignment(wrap_text=True, vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = width
    ws.row_dimensions[row].height = 32
    ws.freeze_panes = ws.cell(row=row + 1, column=2)


def shade_calc(ws, cols, first, last):
    for i, (_t, _w, kind) in enumerate(cols, start=1):
        if kind == "calc":
            for r in range(first, last + 1):
                ws.cell(row=r, column=i).fill = CALC_FILL


def print_setup(ws, landscape=True):
    ws.page_setup.orientation = "landscape" if landscape else "portrait"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.center.text = FOOTER
    ws.oddFooter.center.size = 8


def howto(ws, title, intro, sections):
    ws.column_dimensions["A"].width = 100
    ws.sheet_view.showGridLines = False
    r = 1
    ws.cell(row=r, column=1, value=title).font = TITLE
    r += 2
    for line in intro:
        c = ws.cell(row=r, column=1, value=line)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        r += 1
    for head, lines in sections:
        r += 1
        ws.cell(row=r, column=1, value=head).font = H2
        r += 1
        for line in lines:
            c = ws.cell(row=r, column=1, value=line)
            c.alignment = Alignment(wrap_text=True, vertical="top")
            r += 1
    r += 1
    ws.cell(row=r, column=1, value=FOOTER).font = SMALL
    print_setup(ws, landscape=False)
    ws.print_area = f"A1:A{r}"


# ---------------------------------------------------------------- returns tracker
def returns_tracker(path):
    wb = Workbook()
    how = wb.active
    how.title = "How to use"
    pur = wb.create_sheet("Purchases")
    summ = wb.create_sheet("Client totals")
    sett = wb.create_sheet("Stores")

    # Stores and settings
    sett["A1"], sett["B1"] = "Store", "Return window (days)"
    for c in ("A1", "B1"):
        sett[c].fill, sett[c].font = HEAD_FILL, HEAD_FONT
    sett.column_dimensions["A"].width = 30
    sett.column_dimensions["B"].width = 22
    sett["A2"], sett["B2"] = "Example store (replace me)", 30
    sett["A2"].font = sett["B2"].font = EXAMPLE_FONT
    sett["D1"] = "Warn me this many days before the return-by date"
    sett["D1"].font = Font(bold=True)
    sett["E1"] = 7
    sett["E1"].fill = AMBER
    sett.column_dimensions["D"].width = 48
    sett["D3"] = ("List the stores you buy from and their return window in days. Check each store's current "
                  "policy: windows change, and some items (clearance, custom, opened) can't go back.")
    sett["D3"].alignment = Alignment(wrap_text=True, vertical="top")
    sett.row_dimensions[3].height = 60
    sett.freeze_panes = "A2"
    print_setup(sett, landscape=False)

    cols = [
        ("Client", 20, "in"),                       # A
        ("Item", 28, "in"),                         # B
        ("Store", 18, "in"),                        # C
        ("Bought on", 12, "in"),                    # D
        ("Qty", 6, "in"),                           # E
        ("Unit cost", 11, "in"),                    # F
        ("Total", 11, "calc"),                      # G
        ("Paid with (card)", 14, "in"),             # H
        ("Receipt (where it is)", 22, "in"),        # I
        ("Return window (days, blank = Stores tab)", 15, "in"),  # J
        ("Return by", 12, "calc"),                  # K
        ("Keep or return?", 12, "in"),              # L
        ("Returned on", 12, "in"),                  # M
        ("Refund amount", 11, "in"),                # N
        ("Refund went to (card)", 14, "in"),        # O
        ("Status", 12, "calc"),                     # P
        ("Refund check", 14, "calc"),               # Q
        ("Notes", 30, "in"),                        # R
    ]
    header(pur, cols)
    last = ROWS + 1
    for r in range(2, last + 1):
        pur[f"G{r}"] = f'=IF(F{r}="","",IF(E{r}="",1,E{r})*F{r})'
        pur[f"K{r}"] = (f'=IF(D{r}="","",IFERROR(IF(J{r}<>"",D{r}+J{r},'
                        f'D{r}+VLOOKUP(C{r},Stores!$A$2:$B$101,2,FALSE)),""))')
        pur[f"P{r}"] = (f'=IF(AND(A{r}="",B{r}=""),"",IF(M{r}<>"","Returned",IF(L{r}="Keep","Kept",'
                        f'IF(K{r}="","No date",IF(K{r}<TODAY(),"Overdue",'
                        f'IF(K{r}-TODAY()<=Stores!$E$1,"Due soon","Open"))))))')
        pur[f"Q{r}"] = (f'=IF(M{r}="","",IF(N{r}="","Refund missing",IF(ABS(N{r}-G{r})>0.005,"Check amount",'
                        f'IF(AND(O{r}<>"",H{r}<>"",O{r}<>H{r}),"Different card","OK"))))')
        for col in "DKM":
            pur[f"{col}{r}"].number_format = DATE_FMT
        for col in "FGN":
            pur[f"{col}{r}"].number_format = MONEY_FMT
        for i in range(1, len(cols) + 1):
            pur.cell(row=r, column=i).border = BORDER
    shade_calc(pur, cols, 2, last)

    # Example rows, so the sheet shows how it behaves. Dates are relative to the day the file is built,
    # so they read as examples, not real purchases.
    today = dt.date.today()
    examples = [
        ("Example client", "Clear bins, large", "Example store (replace me)", today - dt.timedelta(days=26), 6,
         12.99, "Visa 1234", "Photo in phone, Jan folder", None, "Return", None, None, None, "2 unused"),
        ("Example client", "Drawer dividers", "Example store (replace me)", today - dt.timedelta(days=10), 4,
         8.50, "Visa 1234", "Paper, client folder", None, "Keep", None, None, None, ""),
        ("Example client", "Shelf riser", "Example store (replace me)", today - dt.timedelta(days=20), 2, 15.00,
         "Visa 1234", "Email receipt", None, "Return", today - dt.timedelta(days=3), 30.00, "Amex 9876",
         "Refund went to the wrong card?"),
    ]
    for i, ex in enumerate(examples, start=2):
        (a, b, c, d, e, f, h, i_, j, l, m, n, o, rr) = ex
        for col, val in zip("ABCDEFHIJLMNOR", (a, b, c, d, e, f, h, i_, j, l, m, n, o, rr)):
            if val is not None and val != "":
                pur[f"{col}{i}"] = val
        for col in "ABCDEFHIJLMNOR":
            pur[f"{col}{i}"].font = EXAMPLE_FONT

    dv = DataValidation(type="list", formula1='"Keep,Return,Not sure"', allow_blank=True)
    dv.add(f"L2:L{last}")
    pur.add_data_validation(dv)
    dvd = DataValidation(type="date", operator="greaterThan", formula1="36526", allow_blank=True,
                         error="Enter a date, for example 2027-01-15.", errorTitle="Date")
    dvd.add(f"D2:D{last}")
    dvd.add(f"M2:M{last}")
    pur.add_data_validation(dvd)
    dvw = DataValidation(type="whole", operator="between", formula1="0", formula2="3650", allow_blank=True,
                         error="Enter a number of days, for example 30.", errorTitle="Return window")
    dvw.add(f"J2:J{last}")
    pur.add_data_validation(dvw)

    rng = f"A2:R{last}"
    pur.conditional_formatting.add(rng, FormulaRule(formula=['$P2="Overdue"'], fill=RED, stopIfTrue=True))
    pur.conditional_formatting.add(rng, FormulaRule(formula=['$P2="Due soon"'], fill=AMBER, stopIfTrue=True))
    pur.conditional_formatting.add(rng, FormulaRule(formula=['$P2="Returned"'], fill=GREEN, stopIfTrue=True))
    pur.conditional_formatting.add(rng, FormulaRule(formula=['$P2="Kept"'], fill=GREY, stopIfTrue=True))
    pur.conditional_formatting.add(f"Q2:Q{last}", FormulaRule(
        formula=['AND($Q2<>"",$Q2<>"OK")'], font=Font(bold=True, color="9C0006")))
    pur.auto_filter.ref = f"A1:R{last}"
    print_setup(pur)
    pur.print_title_rows = "1:1"

    # Client totals
    scols = [
        ("Client (type each name once)", 28, "in"),
        ("Spent", 12, "calc"),
        ("Refunded", 12, "calc"),
        ("Net (spent minus refunds)", 14, "calc"),
        ("Still to return", 14, "calc"),
        ("Overdue items", 10, "calc"),
        ("Due soon items", 10, "calc"),
    ]
    header(summ, scols)
    srows = 51
    p = f"Purchases!$A$2:$A${last}"
    for r in range(2, srows + 1):
        summ[f"B{r}"] = f'=IF(A{r}="","",SUMIFS(Purchases!$G$2:$G${last},{p},A{r}))'
        summ[f"C{r}"] = f'=IF(A{r}="","",SUMIFS(Purchases!$N$2:$N${last},{p},A{r}))'
        summ[f"D{r}"] = f'=IF(A{r}="","",B{r}-C{r})'
        summ[f"E{r}"] = (f'=IF(A{r}="","",SUMIFS(Purchases!$G$2:$G${last},{p},A{r},'
                         f'Purchases!$L$2:$L${last},"Return",Purchases!$M$2:$M${last},""))')
        summ[f"F{r}"] = f'=IF(A{r}="","",COUNTIFS({p},A{r},Purchases!$P$2:$P${last},"Overdue"))'
        summ[f"G{r}"] = f'=IF(A{r}="","",COUNTIFS({p},A{r},Purchases!$P$2:$P${last},"Due soon"))'
        for col in "BCDE":
            summ[f"{col}{r}"].number_format = MONEY_FMT
        for i in range(1, 8):
            summ.cell(row=r, column=i).border = BORDER
    summ["A2"] = "Example client"
    summ["A2"].font = EXAMPLE_FONT
    shade_calc(summ, scols, 2, srows)
    summ.conditional_formatting.add(f"F2:F{srows}", FormulaRule(formula=["AND(ISNUMBER(F2),F2>0)"], fill=RED))
    summ.conditional_formatting.add(f"G2:G{srows}", FormulaRule(formula=["AND(ISNUMBER(G2),G2>0)"], fill=AMBER))
    print_setup(summ)

    howto(
        how,
        "Client purchase and returns tracker",
        [
            "For professional organizers who buy product for clients: one row per item you buy, so you always "
            "know what was bought for whom, what it cost, where the receipt is, what still has to go back and by "
            "when, and whether the refund came back to the right card.",
            "White columns are yours to fill in. Shaded columns work themselves out. The three grey example rows "
            "show how it behaves: delete them when you start.",
        ],
        [
            ("1. Set up once (Stores tab)", [
                "List the stores you buy from and each one's return window in days. Check each store's current "
                "policy; windows change and some items can't go back.",
                "Cell E1 on the Stores tab sets how early you are warned (7 days unless you change it).",
            ]),
            ("2. When you buy (Purchases tab)", [
                "Add a row per item: client, item, store, date, quantity, unit cost, the card you paid with, and "
                "where the receipt is (a photo album, an email folder, a paper envelope).",
                "Return by fills in from the store's window. Type a number in the Return window column to override "
                "it for one item.",
                "Mark each item Keep, Return or Not sure as soon as you know.",
            ]),
            ("3. Colours and Status", [
                "Red row: Overdue. The return-by date has passed and the item isn't marked returned or kept.",
                "Amber row: Due soon. The return-by date is within the warning window.",
                "Green row: Returned. Grey row: Kept.",
                "No date: the store isn't on the Stores tab and no window was typed.",
            ]),
            ("4. When you return something", [
                "Enter the date returned, the refund amount and the card it went back to.",
                "Refund check flags: Refund missing (no amount yet), Check amount (refund differs from what you "
                "paid, e.g. a partial return), Different card (the refund went to another card than the one you "
                "paid with).",
            ]),
            ("5. Billing and end of job (Client totals tab)", [
                "Type each client's name once in column A, spelled as on the Purchases tab. You see what you spent, "
                "what came back, the net to bill, the value still waiting to be returned, and how many items are "
                "overdue or due soon.",
                "Filter the Purchases tab by client (the arrows on the header row) for an itemised list to attach "
                "to an invoice.",
            ]),
            ("Printing", [
                "Each tab prints one page wide. Filter first to print one client.",
                "Works in Excel, Google Sheets (File, Import) and LibreOffice. Status uses today's date, so it "
                "updates each time you open the file.",
            ]),
        ],
    )
    wb.active = 0
    wb.save(path)


# ---------------------------------------------------------------- holiday slot planner
def slot_planner(path):
    wb = Workbook()
    how = wb.active
    how.title = "How to use"
    hol = wb.create_sheet("Holidays")
    cli = wb.create_sheet("Clients")
    req = wb.create_sheet("Requests")
    board = wb.create_sheet("Slot board")
    rule = wb.create_sheet("Priority rule")

    # Priority rule settings
    rule.column_dimensions["A"].width = 52
    rule.column_dimensions["B"].width = 12
    rule.column_dimensions["D"].width = 70
    rule["A1"] = "Priority rule (change the numbers to suit you)"
    rule["A1"].font = H2
    rule["A3"], rule["B3"] = "Points for a regular client", 100
    rule["A4"], rule["B4"] = "Points per full year as a client", 10
    rule["A5"], rule["B5"] = "Most years that count", 5
    for c in ("B3", "B4", "B5"):
        rule[c].fill = AMBER
    rule["D3"] = ("Score = regular points + points per year x years as a client (up to the cap). "
                  "Highest score gets the slot first; on a tie, whoever asked first; then the lower request number.")
    rule["D3"].alignment = Alignment(wrap_text=True, vertical="top")
    rule.row_dimensions[3].height = 60
    rule["D5"] = ("Set regular points to 0 to go purely by who asked first. Set years points to 0 to treat all "
                  "regulars the same.")
    rule["D5"].alignment = Alignment(wrap_text=True, vertical="top")
    rule.row_dimensions[5].height = 45
    print_setup(rule, landscape=False)

    # Holidays
    hcols = [("Date", 12, "in"), ("Holiday", 24, "in"), ("Most visits I can do that day", 14, "in")]
    header(hol, hcols)
    holidays = [
        (dt.date(2027, 5, 31), "Memorial Day", 8),
        (dt.date(2027, 7, 4), "Independence Day", 8),
        (dt.date(2027, 9, 6), "Labor Day", 8),
        (dt.date(2027, 11, 25), "Thanksgiving", 6),
        (dt.date(2027, 12, 24), "Christmas Eve", 6),
        (dt.date(2027, 12, 25), "Christmas Day", 5),
        (dt.date(2027, 12, 31), "New Year's Eve", 6),
        (dt.date(2028, 1, 1), "New Year's Day", 6),
    ]
    hrows = 61
    for r in range(2, hrows + 1):
        hol[f"A{r}"].number_format = DATE_FMT + " ddd"
        for i in range(1, 4):
            hol.cell(row=r, column=i).border = BORDER
    for r, (d, name, cap) in enumerate(holidays, start=2):
        hol[f"A{r}"], hol[f"B{r}"], hol[f"C{r}"] = d, name, cap
    hol["E1"] = ("Add every busy day you want to plan: each day of a holiday week if you like. "
                 "The visit numbers are examples; set your own.")
    hol["E1"].alignment = Alignment(wrap_text=True, vertical="top")
    hol.column_dimensions["E"].width = 50
    hol.row_dimensions[1].height = 48
    print_setup(hol, landscape=False)

    # Clients
    ccols = [
        ("Client", 24, "in"),
        ("Pets", 20, "in"),
        ("Regular? (Yes/No)", 10, "in"),
        ("Client since", 12, "in"),
        ("Years as client", 9, "calc"),
        ("Score", 8, "calc"),
        ("Notes (keys, meds, where they're travelling)", 40, "in"),
    ]
    header(cli, ccols)
    crows = 201
    for r in range(2, crows + 1):
        cli[f"D{r}"].number_format = DATE_FMT
        cli[f"E{r}"] = f'=IF(OR(D{r}="",D{r}>TODAY()),"",DATEDIF(D{r},TODAY(),"y"))'
        cli[f"F{r}"] = (f"=IF(A{r}=\"\",\"\",IF(C{r}=\"Yes\",'Priority rule'!$B$3,0)"
                        f"+'Priority rule'!$B$4*MIN(IF(E{r}=\"\",0,E{r}),'Priority rule'!$B$5))")
        for i in range(1, 8):
            cli.cell(row=r, column=i).border = BORDER
    today = dt.date.today()
    ex_clients = [
        ("Example: the Parks", "2 dogs", "Yes", dt.date(today.year - 4, 3, 1), "Weekly walks"),
        ("Example: J. Ortiz", "1 cat", "Yes", dt.date(today.year - 1, 6, 1), "Every other week"),
        ("Example: new family", "1 dog", "No", None, "First booking"),
        ("Example: the Lees", "2 cats", "No", dt.date(today.year - 2, 9, 1), "Holidays only"),
    ]
    for r, (a, b, c, d, g) in enumerate(ex_clients, start=2):
        cli[f"A{r}"], cli[f"B{r}"], cli[f"C{r}"], cli[f"G{r}"] = a, b, c, g
        if d:
            cli[f"D{r}"] = d
        for col in "ABCDG":
            cli[f"{col}{r}"].font = EXAMPLE_FONT
    shade_calc(cli, ccols, 2, crows)
    dvy = DataValidation(type="list", formula1='"Yes,No"', allow_blank=True)
    dvy.add(f"C2:C{crows}")
    cli.add_data_validation(dvy)
    cli.auto_filter.ref = f"A1:G{crows}"
    print_setup(cli)

    # Requests
    rcols = [
        ("Request #", 9, "calc"),                     # A
        ("Client (as on Clients tab)", 24, "in"),     # B
        ("Asked on", 12, "in"),                       # C
        ("Date wanted", 13, "in"),                    # D
        ("Visits that day", 9, "in"),                 # E
        ("Regular?", 9, "calc"),                      # F
        ("Score", 8, "calc"),                         # G
        ("Place in line for that date", 10, "calc"),  # H
        ("Fits in the day?", 11, "calc"),             # I
        ("Decision", 12, "in"),                       # J
        ("Freed slot offered on", 12, "in"),          # K
        ("Notes", 30, "in"),                          # L
        ("key", 4, "calc"),                           # M helper: date|place for the slot board
        ("ask", 4, "calc"),                           # N helper: asked-on, blank sorts last
        ("wait", 4, "calc"),                          # O helper: place in line if not yet booked
    ]
    header(req, rcols)
    rrows = 301
    D = f"$D$2:$D${rrows}"
    G = f"$G$2:$G${rrows}"
    N = f"$N$2:$N${rrows}"
    O = f"$O$2:$O${rrows}"
    A = f"$A$2:$A${rrows}"
    J = f"$J$2:$J${rrows}"
    H = f"$H$2:$H${rrows}"
    E = f"$E$2:$E${rrows}"
    for r in range(2, rrows + 1):
        req[f"A{r}"] = f'=IF(B{r}="","",ROW()-1)'
        req[f"F{r}"] = f'=IF(B{r}="","",IFERROR(VLOOKUP(B{r},Clients!$A$2:$C${crows},3,FALSE),"Not listed"))'
        req[f"G{r}"] = f'=IF(B{r}="","",IFERROR(VLOOKUP(B{r},Clients!$A$2:$F${crows},6,FALSE),0))'
        # Place in line among requests for the same date that are still live (not Declined or Cancelled).
        live = f'{J},"<>Cancelled",{J},"<>Declined"'
        req[f"H{r}"] = (
            f'=IF(OR(B{r}="",D{r}="",J{r}="Cancelled",J{r}="Declined"),"",'
            f'1+COUNTIFS({D},D{r},{G},">"&G{r},{live})'
            f'+COUNTIFS({D},D{r},{G},G{r},{N},"<"&N{r},{live})'
            f'+COUNTIFS({D},D{r},{G},G{r},{N},N{r},{A},"<"&A{r},{live}))'
        )
        req[f"N{r}"] = f'=IF(B{r}="","",IF(C{r}="",2958465,C{r}))'
        req[f"O{r}"] = f'=IF(AND(OR(J{r}="Waitlist",J{r}=""),H{r}<>""),H{r},"")'
        req[f"I{r}"] = (
            # Confirmed visits are committed; the rest queue behind them in place-in-line order.
            f'=IF(H{r}="","",IF(J{r}="Confirmed","Booked",'
            f'IF(IFERROR(VLOOKUP(D{r},Holidays!$A$2:$C${hrows},3,FALSE),"")="","Date not on Holidays tab",'
            f'IF(SUMIFS({E},{D},D{r},{J},"Confirmed")+SUMIFS({E},{D},D{r},{H},"<="&H{r},{J},"<>Confirmed")'
            f'<=VLOOKUP(D{r},Holidays!$A$2:$C${hrows},3,FALSE),"Fits","Waitlist"))))'
        )
        req[f"M{r}"] = f'=IF(O{r}="","",D{r}&"|"&O{r})'
        for col in "CDK":
            req[f"{col}{r}"].number_format = DATE_FMT
        for i in range(1, 13):
            req.cell(row=r, column=i).border = BORDER
    for col in "MNO":
        req.column_dimensions[col].hidden = True
    shade_calc(req, rcols, 2, rrows)

    xmas = dt.date(2027, 12, 25)
    ex_req = [
        ("Example: new family", dt.date(2027, 9, 2), xmas, 1, "Waitlist"),
        ("Example: the Parks", dt.date(2027, 10, 15), xmas, 2, "Confirmed"),
        ("Example: the Lees", dt.date(2027, 10, 1), xmas, 2, "Confirmed"),
        ("Example: J. Ortiz", dt.date(2027, 11, 20), xmas, 1, "Cancelled"),
    ]
    for r, (b, c, d, e, j) in enumerate(ex_req, start=2):
        req[f"B{r}"], req[f"C{r}"], req[f"D{r}"], req[f"E{r}"], req[f"J{r}"] = b, c, d, e, j
        for col in "BCDEJ":
            req[f"{col}{r}"].font = EXAMPLE_FONT
    dvj = DataValidation(type="list", formula1='"Confirmed,Waitlist,Declined,Cancelled"', allow_blank=True)
    dvj.add(f"J2:J{rrows}")
    req.add_data_validation(dvj)
    req.conditional_formatting.add(f"A2:L{rrows}", FormulaRule(formula=['$J2="Confirmed"'], fill=GREEN,
                                                               stopIfTrue=True))
    req.conditional_formatting.add(f"A2:L{rrows}", FormulaRule(formula=['$J2="Cancelled"'], fill=GREY,
                                                               stopIfTrue=True))
    req.conditional_formatting.add(f"A2:L{rrows}", FormulaRule(
        formula=['AND($J2="",$I2="Fits")'], fill=AMBER, stopIfTrue=True))
    req.conditional_formatting.add(f"I2:I{rrows}", FormulaRule(formula=['$I2="Waitlist"'],
                                                               font=Font(bold=True, color="9C0006")))
    req.auto_filter.ref = f"A1:L{rrows}"
    print_setup(req)
    req.print_title_rows = "1:1"

    # Slot board
    bcols = [
        ("Date", 14, "calc"),
        ("Holiday", 20, "calc"),
        ("Most visits", 9, "calc"),
        ("Confirmed visits", 10, "calc"),
        ("Free visits", 9, "calc"),
        ("Requests not yet booked", 10, "calc"),
        ("Next in line for a freed slot", 26, "calc"),
    ]
    header(board, bcols)
    for r in range(2, hrows + 1):
        board[f"A{r}"] = f'=IF(Holidays!A{r}="","",Holidays!A{r})'
        board[f"A{r}"].number_format = DATE_FMT + " ddd"
        board[f"B{r}"] = f'=IF(A{r}="","",Holidays!B{r})'
        board[f"C{r}"] = f'=IF(A{r}="","",Holidays!C{r})'
        board[f"D{r}"] = f'=IF(A{r}="","",SUMIFS(Requests!{E},Requests!{D},A{r},Requests!{J},"Confirmed"))'
        board[f"E{r}"] = f'=IF(A{r}="","",C{r}-D{r})'
        board[f"F{r}"] = f'=IF(A{r}="","",COUNTIFS(Requests!{D},A{r},Requests!{O},">0"))'
        board[f"G{r}"] = (
            f'=IF(OR(A{r}="",F{r}=0),"",IFERROR(INDEX(Requests!$B$2:$B${rrows},MATCH(A{r}&"|"&'
            f'_xlfn.MINIFS(Requests!{O},Requests!{D},A{r}),Requests!$M$2:$M${rrows},0)),""))'
        )
        for i in range(1, 8):
            board.cell(row=r, column=i).border = BORDER
    board.conditional_formatting.add(f"A2:G{hrows}", FormulaRule(
        formula=['AND(ISNUMBER($E2),$E2>0,$F2>0)'], fill=AMBER, stopIfTrue=True))
    board.conditional_formatting.add(f"E2:E{hrows}", FormulaRule(formula=['AND(ISNUMBER($E2),$E2<0)'], fill=RED))
    board["I1"] = ("Amber row: a visit is free and someone is waiting. Offer it to the person in the last column, "
                   "write the date in 'Freed slot offered on' on the Requests tab, and change their Decision "
                   "when they answer. Red Free visits: you've confirmed more than you said you can do.")
    board["I1"].alignment = Alignment(wrap_text=True, vertical="top")
    board.column_dimensions["I"].width = 50
    board.row_dimensions[1].height = 90
    print_setup(board, landscape=False)

    howto(
        how,
        "Holiday slot planner for pet sitters",
        [
            "For sitters and dog walkers whose holidays fill up: one place to list holiday requests, rank them by "
            "a rule you choose (regulars first, then long-standing clients, then whoever asked first), see who "
            "fits in each day, and know straight away who gets a slot when someone cancels.",
            "White columns are yours to fill in. Shaded columns work themselves out. Rows in grey italics are "
            "examples: delete them when you start.",
        ],
        [
            ("1. Set up once", [
                "Holidays tab: the busy days you want to plan and the most visits you can do on each. The dates "
                "and numbers are examples.",
                "Clients tab: each client, whether they are a regular, and when they started with you.",
                "Priority rule tab: how many points a regular gets and how much each year with you counts. The "
                "Score column on the Clients tab follows it.",
            ]),
            ("2. As requests come in (Requests tab)", [
                "One row per client per day: who, when they asked, the date they want and how many visits that "
                "day. Spell the client's name exactly as on the Clients tab.",
                "Place in line ranks everyone who asked for the same date by the rule. Fits in the day? shows "
                "Booked once you confirm someone; confirmed visits are never bumped. For everyone else it says "
                "whether they fit in what's left of the day, counting the people ahead of them.",
                "Put in the date they asked: a request with no 'Asked on' date goes to the back of its tie.",
                "Set Decision to Confirmed or Waitlist when you answer them. Amber rows fit but have no decision "
                "yet.",
            ]),
            ("3. When someone cancels", [
                "Change their Decision to Cancelled. The Slot board tab shows free visits for that day and who is "
                "next in line among everyone not yet booked (waitlisted or not answered yet).",
                "Write the date you offered it in 'Freed slot offered on'. If they say no, mark them Declined and "
                "the next person moves up.",
            ]),
            ("4. Why bother with a rule", [
                "A rule written down is easier to explain to a client who didn't get Christmas Day, and you "
                "decide once instead of at 10 pm on December 22.",
                "Tell clients the rule when they book: 'regular clients get first pick of holiday dates; after "
                "that it's first come, first served.'",
            ]),
            ("Printing", [
                "Each tab prints one page wide. Print the Slot board to keep on the fridge.",
                "Works in Excel, Google Sheets (File, Import) and LibreOffice. The Slot board's 'next in line' "
                "needs Excel 2019 or later, Microsoft 365, Google Sheets or LibreOffice.",
            ]),
        ],
    )
    wb.active = 0
    wb.save(path)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    returns_tracker(OUT / "organizer-returns-tracker.xlsx")
    slot_planner(OUT / "sitter-holiday-slot-planner.xlsx")
    print("built", OUT)
