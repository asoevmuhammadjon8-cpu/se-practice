```plantuml
@startuml SmartCampus_StudyRoomBooking
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome

actor "Student" as Student
actor "Administrator" as Admin

rectangle "Smart Campus Study Room Booking System" {
  usecase "View availability" as UC_View
  usecase "Book room" as UC_Book
  usecase "Cancel booking" as UC_Cancel
  usecase "Send confirmation" as UC_Confirm
  usecase "Block or unblock room" as UC_Block
  usecase "Review usage" as UC_Review
}

' Student associations
Student --> UC_View
Student --> UC_Book
Student --> UC_Cancel

' Administrator associations
Admin --> UC_Block
Admin --> UC_Review

' Every booking or cancellation is always confirmed
UC_Book ..> UC_Confirm : <<include>>
UC_Cancel ..> UC_Confirm : <<include>>

@enduml
```

**Why I modelled it this way:**

- **Actors:** Student and Administrator are both outside the system boundary (the `rectangle`).
- **Student links:** The Student starts View availability, Book room, and Cancel booking. These are the student's own goals.
- **Administrator links:** The Administrator starts Block or unblock room and Review usage. These are management tasks, so a student doesn't use them.
- **Send confirmation:** No actor starts this. The system does it as a required step whenever a booking is made or cancelled. That's why it is joined to Book room and Cancel booking with `<<include>>` and has no actor line.
- **No `<<extend>>`:** None of the use cases is clearly an optional or conditional add-on to another, so I didn't use it.
- **View availability and Book room are separate:** A student can check availability without booking, and the task doesn't say booking must always start with a check. A forced `<<include>>` between them wouldn't be justified.
- **Not modelled:** Screens, databases, and internal classes are left out, as you asked.

If your coursework expects the Administrator to check availability before blocking a room, you could add `Admin --> UC_View`. I left it out because the requirements don't clearly call for it.
