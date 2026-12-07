# How the workbook was produced and tested (disclosed)

The low-code logic is **only the spreadsheet formulas** in `../smart-campus-lowcode.xlsx` (listed in `../formulas.md`).
The AI assistant (Claude Code) authored those formulas and wrote them into the workbook with `build_sheet.py`
(openpyxl) instead of typing them into the Calc GUI cell by cell. `test_sheet.py` runs T1-T8 on one workbook:
it types each case's inputs into cells B4-B7, LibreOffice Calc (headless) recalculates and saves the file, and
the output cells B10-B12 and the `Bookings` sheet are read back. The results are produced by Calc's formula
engine, not by these scripts.
