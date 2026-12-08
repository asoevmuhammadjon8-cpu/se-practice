# ClassSpot - low-code configuration (Google Sheets)

Spreadsheet "ClassSpot - low-code (SIS 06)" in my free Google account, one sheet ("Лист1"),
locale United States, sharing: private (only the owner). Each row is one booking request; rows with
the same `Case` value form one sequence that starts from the seed state (Aigerim 4, Daniyar 3,
capacity 12, so 5 places left). Columns A-C are typed in, D-L are formulas.

`classspot-lowcode-values.csv` is the sheet's values as Google Sheets exports them
(`/gviz/tq?tqx=out:csv`), downloaded on 2026-12-08 after all formulas had calculated. Rows X1 and
X2 are two extra probes I added after T1-T8 (see report 4.3).

The formulas below are the exact text pasted into row 2 (row r; p = r-1 is the row above). Rows
3-14 hold the same formulas with their own row numbers. Sheets shows them with Russian function
names (ЕСЛИ, СЖПРОБЕЛЫ) because the account's interface language is Russian.

| Col | Header | Formula in row 2 |
| --- | --- | --- |
| D | Name ok (R1) | `=IF(OR(LEN(TRIM(B2))<2,LEN(TRIM(B2))>30),FALSE,AND(REGEXMATCH(TRIM(B2),"^[^ -]+([ -][^ -]+)*$"),SUMPRODUCT(EXACT(UPPER(MID(TRIM(B2),SEQUENCE(LEN(TRIM(B2))),1)),LOWER(MID(TRIM(B2),SEQUENCE(LEN(TRIM(B2))),1)))*(MID(TRIM(B2),SEQUENCE(LEN(TRIM(B2))),1)<>" ")*(MID(TRIM(B2),SEQUENCE(LEN(TRIM(B2))),1)<>"-"))=0))` |
| E | Spots ok (R2) | `=REGEXMATCH(TRIM(TO_TEXT(C2)),"^[1-4]$")` |
| F | Left before | `=12-7-SUMIFS(K$1:K1,A$1:A1,A2)` |
| G | Existing booking (R3) | `=IFERROR(INDEX({"Aigerim";"Daniyar"},MATCH(LOWER(TRIM(B2)),{"aigerim";"daniyar"},0)),IFERROR(INDEX(FILTER(L$1:L1,A$1:A1=A2,L$1:L1<>"",LOWER(L$1:L1)=LOWER(TRIM(B2))),1),""))` |
| H | Status | `=IF(AND(D2,E2,G2=""),IF(VALUE(TO_TEXT(C2))<=F2,"BOOKED","REJECTED"),"REJECTED")` |
| I | Message | `=IF(NOT(D2),"Enter a name of 2-30 letters.",IF(NOT(E2),"Choose 1 to 4 spots.",IF(G2<>"",G2&" already has a booking.",IF(H2="REJECTED",IF(F2=0,"The class is full.","Only "&F2&IF(F2=1," spot"," spots")&" left."),"Booked "&K2&IF(K2=1," spot"," spots")&" for "&TRIM(B2)&". "&J2&IF(J2=1," spot"," spots")&" left."))))` |
| J | Left after | `=IF(H2="BOOKED",F2-VALUE(TO_TEXT(C2)),F2)` |
| K | Booked spots | `=IF(H2="BOOKED",VALUE(TO_TEXT(C2)),0)` |
| L | Booked name | `=IF(H2="BOOKED",TRIM(B2),"")` |

Why D is not a regular expression: Sheets' REGEXMATCH refused `\p{L}` ("not a valid regular
expression", `evidence/lowcode-regex-error.png`), so "letter" is checked as "a character whose upper and lower
case differ". `UPPER(x)=LOWER(x)` did not work for this because `=` compares text without case;
`EXACT` does.

No .xlsx is committed: fetching `/export?format=xlsx` from the page failed (the export redirects
to another Google host), and File > Download would have saved it on my computer, not in this
repository. The CSV and this table hold the same values and formulas in a form that diffs in git.
