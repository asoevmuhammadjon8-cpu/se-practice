# Writes the low-code build: a LibreOffice Calc / Excel workbook whose logic is spreadsheet formulas only.
import sys
from openpyxl import Workbook
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.styles import Font, PatternFill, Alignment
out = sys.argv[1]
start, dur, blocked, now = (sys.argv[2:6] + ["11:30", "60", "no", "09:00"][len(sys.argv[2:6]):])
wb = Workbook()
ws = wb.active; ws.title = "Checker"
bk = wb.create_sheet("Bookings")
# --- data: the fixed bookings (README 3.1), minutes since midnight kept beside the text
bk.append(["id", "start", "end", "startMin", "endMin"])
bk.append(["B1", "10:00", "11:00", 600, 660])
bk.append(["B2", "14:00", "15:00", 840, 900])
bk.protection.sheet = True   # read-only sheet (no password): checks cannot write here
# --- the form
ws["A1"] = "Smart Campus availability - Room A-101 (fictional data)"; ws["A1"].font = Font(bold=True, size=14)
ws["A3"] = "INPUTS"; ws["A3"].font = Font(bold=True)
ws["A4"], ws["A5"], ws["A6"], ws["A7"] = "start (HH:MM)", "durationMinutes", "roomBlocked (yes/no)", "now (HH:MM)"
ws["B4"], ws["B6"], ws["B7"] = start, blocked, now
try:
    ws["B5"] = int(dur) if dur.strip().lstrip("+-").isdigit() and dur.strip()[0] != "+" else dur
except Exception:
    ws["B5"] = dur
dv = DataValidation(type="list", formula1='"yes,no"', allow_blank=False); ws.add_data_validation(dv); dv.add("B6")
ws["A9"] = "OUTPUTS"; ws["A9"].font = Font(bold=True)
ws["A10"], ws["A11"], ws["A12"] = "isAvailable", "reasonCode", "message"
# --- helper cells (column D/E): parsing, as formulas
ws["D3"] = "helpers (formulas)"; ws["D3"].font = Font(italic=True)
def tmin(c):
    return ('IF(ISNUMBER({c}),IF(AND({c}>=0,{c}<1),ROUND({c}*1440,0),"bad"),'
            'IFERROR(IF(AND(LEN(TRIM({c}))=5,MID({c},3,1)=":",VALUE(LEFT({c},2))>=0,VALUE(LEFT({c},2))<=23,'
            'VALUE(RIGHT({c},2))>=0,VALUE(RIGHT({c},2))<=59),VALUE(LEFT({c},2))*60+VALUE(RIGHT({c},2)),"bad"),"bad"))').format(c=c)
ws["D4"], ws["E4"] = "startMin", "=" + tmin("B4")
ws["D5"], ws["E5"] = "durationWhole", '=IF(ISNUMBER(B5),IF(B5=INT(B5),B5,"bad"),IFERROR(IF(TRIM(B5)=TEXT(VALUE(TRIM(B5)),"0"),VALUE(TRIM(B5)),"bad"),"bad"))'
ws["D6"], ws["E6"] = "endMin", '=IF(OR(E4="bad",E5="bad"),"bad",E4+E5)'
ws["D7"], ws["E7"] = "nowMin", "=" + tmin("B7")
ws["D8"], ws["E8"] = "overlapCount", '=IF(E6="bad",0,COUNTIFS(Bookings!E2:E3,">"&E4,Bookings!D2:D3,"<"&E6))'
ws["D9"], ws["E9"] = "overlapWith", ('=IF(E6="bad","",IF(AND(Bookings!E2>E4,Bookings!D2<E6),Bookings!A2&" "&Bookings!B2&"-"&Bookings!C2,'
                                    'IF(AND(Bookings!E3>E4,Bookings!D3<E6),Bookings!A3&" "&Bookings!B3&"-"&Bookings!C3,"")))')
# --- the workflow: rules in README 3.3 order
ws["B11"] = ('=IF(OR(E4="bad",E7="bad",E5="bad"),"invalid_time",IF(OR(E5<=0,E6>1440),"invalid_time",'
             'IF(E4<=E7,"past_time",IF(E5>120,"too_long",IF(LOWER(TRIM(B6))="yes","room_blocked",'
             'IF(E8>0,"overlap","available"))))))')
ws["B10"] = '=B11="available"'
ws["B12"] = ('=IF(B11="available","Room A-101 is available "&TEXT(E4/1440,"HH:MM")&"-"&TEXT(E6/1440,"HH:MM")&".",'
             'IF(B11="overlap","Overlaps the booking "&E9&".",IF(B11="room_blocked","Room A-101 is blocked.",'
             'IF(B11="too_long","A booking can last at most 120 minutes.",IF(B11="past_time","Choose a start time later than now.",'
             '"Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.")))))')
ws["A14"] = "Bookings (sheet Bookings, read only):"; ws["B14"] = '=Bookings!A2&" "&Bookings!B2&"-"&Bookings!C2&", "&Bookings!A3&" "&Bookings!B3&"-"&Bookings!C3'
for c in ("B4", "B5", "B6", "B7"):
    ws[c].fill = PatternFill("solid", fgColor="FFF6D5")
for c in ("B10", "B11", "B12"):
    ws[c].fill = PatternFill("solid", fgColor="DDEBF7"); ws[c].font = Font(bold=True)
ws.column_dimensions["A"].width = 24; ws.column_dimensions["B"].width = 62
ws.column_dimensions["D"].width = 16; ws.column_dimensions["E"].width = 16
for c in ("B4", "B7"):
    ws[c].number_format = "@"
for sh in (ws, bk):
    sh.page_setup.orientation = "landscape"
    sh.sheet_properties.pageSetUpPr.fitToPage = True
    sh.page_setup.fitToWidth = 1; sh.page_setup.fitToHeight = 1
    sh.print_options.gridLines = True
    sh.print_options.headings = True
wb.save(out)
