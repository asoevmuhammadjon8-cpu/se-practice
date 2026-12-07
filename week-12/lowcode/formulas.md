# Low-code build: every formula, as exported from the workbook

Builder: LibreOffice Calc 24.2 (free, open source). Files: `smart-campus-lowcode.xlsx`, `smart-campus-lowcode.ods`, `bookings.csv`.

## Sheet `Checker`

| Cell | Value or formula |
| --- | --- |
| A1 | `Smart Campus availability - Room A-101 (fictional data)` |
| A3 | `INPUTS` |
| D3 | `helpers (formulas)` |
| A4 | `start (HH:MM)` |
| B4 | `11:30` |
| D4 | `startMin` |
| E4 | `=IF(ISNUMBER(B4),IF(AND(B4>=0,B4<1),ROUND(B4*1440,0),"bad"),IFERROR(IF(AND(LEN(TRIM(B4))=5,MID(B4,3,1)=":",VALUE(LEFT(B4,2))>=0,VALUE(LEFT(B4,2))<=23,VALUE(RIGHT(B4,2))>=0,VALUE(RIGHT(B4,2))<=59),VALUE(LEFT(B4,2))*60+VALUE(RIGHT(B4,2)),"bad"),"bad"))` |
| A5 | `durationMinutes` |
| B5 | `60` |
| D5 | `durationWhole` |
| E5 | `=IF(ISNUMBER(B5),IF(B5=INT(B5),B5,"bad"),IFERROR(IF(TRIM(B5)=TEXT(VALUE(TRIM(B5)),"0"),VALUE(TRIM(B5)),"bad"),"bad"))` |
| A6 | `roomBlocked (yes/no)` |
| B6 | `no` |
| D6 | `endMin` |
| E6 | `=IF(OR(E4="bad",E5="bad"),"bad",E4+E5)` |
| A7 | `now (HH:MM)` |
| B7 | `09:00` |
| D7 | `nowMin` |
| E7 | `=IF(ISNUMBER(B7),IF(AND(B7>=0,B7<1),ROUND(B7*1440,0),"bad"),IFERROR(IF(AND(LEN(TRIM(B7))=5,MID(B7,3,1)=":",VALUE(LEFT(B7,2))>=0,VALUE(LEFT(B7,2))<=23,VALUE(RIGHT(B7,2))>=0,VALUE(RIGHT(B7,2))<=59),VALUE(LEFT(B7,2))*60+VALUE(RIGHT(B7,2)),"bad"),"bad"))` |
| D8 | `overlapCount` |
| E8 | `=IF(E6="bad",0,COUNTIFS(Bookings!E2:E3,">"&E4,Bookings!D2:D3,"<"&E6))` |
| A9 | `OUTPUTS` |
| D9 | `overlapWith` |
| E9 | `=IF(E6="bad","",IF(AND(Bookings!E2>E4,Bookings!D2<E6),Bookings!A2&" "&Bookings!B2&"-"&Bookings!C2,IF(AND(Bookings!E3>E4,Bookings!D3<E6),Bookings!A3&" "&Bookings!B3&"-"&Bookings!C3,"")))` |
| A10 | `isAvailable` |
| B10 | `=B11="available"` |
| A11 | `reasonCode` |
| B11 | `=IF(OR(E4="bad",E7="bad",E5="bad"),"invalid_time",IF(OR(E5<=0,E6>1440),"invalid_time",IF(E4<=E7,"past_time",IF(E5>120,"too_long",IF(LOWER(TRIM(B6))="yes","room_blocked",IF(E8>0,"overlap","available"))))))` |
| A12 | `message` |
| B12 | `=IF(B11="available","Room A-101 is available "&TEXT(E4/1440,"HH:MM")&"-"&TEXT(E6/1440,"HH:MM")&".",IF(B11="overlap","Overlaps the booking "&E9&".",IF(B11="room_blocked","Room A-101 is blocked.",IF(B11="too_long","A booking can last at most 120 minutes.",IF(B11="past_time","Choose a start time later than now.","Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.")))))` |
| A14 | `Bookings (sheet Bookings, read only):` |
| B14 | `=Bookings!A2&" "&Bookings!B2&"-"&Bookings!C2&", "&Bookings!A3&" "&Bookings!B3&"-"&Bookings!C3` |

## Sheet `Bookings`

| Cell | Value or formula |
| --- | --- |
| A1 | `id` |
| B1 | `start` |
| C1 | `end` |
| D1 | `startMin` |
| E1 | `endMin` |
| A2 | `B1` |
| B2 | `10:00` |
| C2 | `11:00` |
| D2 | `600` |
| E2 | `660` |
| A3 | `B2` |
| B3 | `14:00` |
| C3 | `15:00` |
| D3 | `840` |
| E3 | `900` |
