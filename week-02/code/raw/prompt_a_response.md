# Prompt A — full response, copied verbatim from the chat

**Prompt:** `Write Python code to analyze student marks.`

---

Here is a simple Python program to analyze student marks. It calculates each student's total marks, average, grade, highest marks, lowest marks, and class average.

Python code: Student Marks Analysis

```python

# Student Marks Analysis Program

students = {
    "Ali": [85, 90, 78, 92, 88],
    "Sara": [95, 89, 93, 97, 91],
    "John": [65, 70, 68, 72, 75],
    "Aisha": [45, 55, 60, 50, 58],
    "David": [30, 40, 35, 45, 38]
}

print("===== STUDENT MARKS ANALYSIS =====")

total_class_marks = 0
all_averages = []

for name, marks in students.items():

    total = sum(marks)
    average = total / len(marks)

    total_class_marks += total
    all_averages.append(average)

    if average >= 90:
        grade = "A+"
    elif average >= 80:
        grade = "A"
    elif average >= 70:
        grade = "B"
    elif average >= 60:
        grade = "C"
    elif average >= 50:
        grade = "D"
    else:
        grade = "F"

    print("\nStudent:", name)
    print("Marks:", marks)
    print("Total:", total)
    print("Average:", round(average, 2))
    print("Grade:", grade)

# Class analysis
print("\n===== CLASS SUMMARY =====")

class_average = sum(all_averages) / len(all_averages)

highest_student = max(
    students, key=lambda x: sum(students[x]) / len(students[x])
)

lowest_student = min(
    students, key=lambda x: sum(students[x]) / len(students[x])
)

print("Class Average:", round(class_average, 2))
print("Top Student:", highest_student)
print("Lowest Student:", lowest_student)
print("Total Students:", len(students))
```

Sample output

```text
===== STUDENT MARKS ANALYSIS =====

Student: Ali
Total: 433
Average: 86.6
Grade: A

Student: Sara
Total: 465
Average: 93.0
Grade: A+

Student: John
Total: 350
Average: 70.0
Grade: B

Student: Aisha
Total: 268
Average: 53.6
Grade: D

Student: David
Total: 188
Average: 37.6
Grade: F

===== CLASS SUMMARY =====

Class Average: 68.16
Top Student: Sara
Lowest Student: David
Total Students: 5
```

Features of this program

- Stores marks of multiple students.
- Calculates total marks.
- Calculates average marks.
- Assigns grades automatically.
- Finds the highest-performing student.
- Finds the lowest-performing student.
- Calculates the overall class average.

Python concepts used: Dictionaries, lists, loops, conditional statements, functions such as sum(), max(), and min().

I can also make an advanced version using Pandas and Matplotlib to display student performance in graphs and charts.
