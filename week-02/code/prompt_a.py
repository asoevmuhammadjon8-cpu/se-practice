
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
