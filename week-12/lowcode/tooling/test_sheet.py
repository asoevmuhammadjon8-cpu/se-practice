# T1-T8 (+ hostile inputs) on ONE workbook: each case types new inputs into B4-B7 of the same file,
# LibreOffice Calc recalculates and saves it, the outputs and the Bookings sheet are read back.
import subprocess, sys, os, shutil
from openpyxl import load_workbook
wbpath = sys.argv[1]
work = "/tmp/w12work/sheetrun"; shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
cur = os.path.join(work, "live.xlsx"); shutil.copy(wbpath, cur)
def bookings(path):
    b = load_workbook(path, data_only=True)["Bookings"]
    return [[b.cell(r, k).value for k in range(1, 6)] for r in range(1, b.max_row + 1)]
before = bookings(cur)
print("bookings before:", before)
cases = [("T1","11:30","60","no"),("T2","10:30","60","no"),("T3","11:30","60","yes"),("T4","11:30","0","no"),
         ("T5","11:30","121","no"),("T6","08:00","30","no"),("T7","13:00","60","no"),
         ("DAST-abc","11:30","abc","no"),("DAST-neg","11:30","-5","no"),("DAST-img","11:30","<img src=x onerror=alert(1)>","no"),
         ("EDGE-end24","23:00","60","no")]
for cid, s, d, blk in cases:
    wb = load_workbook(cur)              # formulas kept
    ws = wb["Checker"]
    ws["B4"] = s; ws["B6"] = blk; ws["B7"] = "09:00"
    ws["B5"] = int(d) if d.lstrip("-").isdigit() else d
    wb.save(cur)
    out = os.path.join(work, "out"); shutil.rmtree(out, ignore_errors=True)
    subprocess.run(["soffice", "--headless", "--calc", "--convert-to", "xlsx:Calc MS Excel 2007 XML", "--outdir", out, cur],
                   check=True, capture_output=True)
    shutil.copy(os.path.join(out, "live.xlsx"), cur)   # the recalculated file becomes the live one
    v = load_workbook(cur, data_only=True)["Checker"]
    print(cid, "| isAvailable=", v["B10"].value, "| reasonCode=", v["B11"].value, "| message=", v["B12"].value)
after = bookings(cur)
print("T8 bookings after:", after, "| unchanged:", after == before)
f = load_workbook(cur)["Checker"]
print("formula still in B11 after the runs:", str(f["B11"].value)[:60], "...")
