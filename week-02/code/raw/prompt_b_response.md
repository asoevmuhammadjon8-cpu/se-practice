# Prompt B — full response, copied verbatim from the chat

**Prompt:**

```
You are a Python developer. Implement analyze_marks(marks, pass_mark=50). Return average, highest, lowest, and pass_rate in a dictionary. Accept marks from 0 to 100; raise ValueError for an empty list, non-numeric values, or out-of-range values. Use no external libraries. Return code plus a short explanation.
```

---

```python
def analyze_marks(marks, pass_mark=50):
    if not marks:
        raise ValueError("Marks list cannot be empty")

    for mark in marks:
        if isinstance(mark, bool) or not isinstance(mark, (int, float)):
            raise ValueError("All marks must be numeric")

        if not 0 <= mark <= 100:
            raise ValueError("Marks must be between 0 and 100")

    average = sum(marks) / len(marks)
    highest = max(marks)
    lowest = min(marks)

    passed = sum(1 for mark in marks if mark >= pass_mark)
    pass_rate = (passed / len(marks)) * 100

    return {
        "average": average,
        "highest": highest,
        "lowest": lowest,
        "pass_rate": pass_rate
    }
```

Example usage

```python
marks = [75, 60, 45, 90, 80]

result = analyze_marks(marks)

print(result)
```

Output:

```python
{
    'average': 70.0,
    'highest': 90,
    'lowest': 45,
    'pass_rate': 80.0
}
```

Explanation

- Validation: Checks that the list is not empty and all marks are numeric values between 0 and 100.
- Average: Calculates the sum of marks divided by the number of marks.
- Highest: Returns the maximum mark.
- Lowest: Returns the minimum mark.
- Pass rate: Calculates the percentage of marks greater than or equal to pass_mark.

The default passing mark is 50, but you can change it:

```python
analyze_marks([40, 60, 80], pass_mark=60)
```

No external libraries are required.
