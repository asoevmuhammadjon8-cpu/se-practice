# Prompt C — full response, copied verbatim from the chat

**Prompt:**

```
You are a Python developer. Implement analyze_marks(marks, pass_mark=50). Return average, highest, lowest, and pass_rate in a dictionary. Accept marks from 0 to 100; raise ValueError for an empty list, non-numeric values, or out-of-range values. Use no external libraries. Return code plus a short explanation. Example: analyze_marks([40, 60, 80], 50) → average 60, highest 80, lowest 40, pass_rate 66.67. Include tests for: one mark, decimals, custom pass_mark, empty list, text value, and marks below 0 or above 100. State any remaining assumptions before the code.
```

---

Assumptions

- marks must be a list of numeric values (int or float).
- Boolean values (True and False) are rejected, even though Python treats them as integers.
- Valid marks are inclusive: 0 to 100.
- pass_mark defaults to 50 and is also required to be between 0 and 100.
- A mark equal to pass_mark counts as passing.
- average and pass_rate are rounded to 2 decimal places.
- highest and lowest retain their original numeric values.

Python implementation

```python

def analyze_marks(marks, pass_mark=50):
    if not isinstance(marks, list) or len(marks) == 0:
        raise ValueError("marks must be a non-empty list")

    if (isinstance(pass_mark, bool)
            or not isinstance(pass_mark, (int, float))
            or not 0 <= pass_mark <= 100):
        raise ValueError("pass_mark must be a number between 0 and 100")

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
        "average": round(average, 2),
        "highest": highest,
        "lowest": lowest,
        "pass_rate": round(pass_rate, 2)
    }
```

Tests

The following tests use Python's built-in unittest library (no external dependencies).

```python

import unittest


class TestAnalyzeMarks(unittest.TestCase):

    def test_one_mark(self):
        result = analyze_marks([75])
        self.assertEqual(result, {
            "average": 75,
            "highest": 75,
            "lowest": 75,
            "pass_rate": 100
        })

    def test_decimal_marks(self):
        result = analyze_marks([40.5, 60.5, 80.5])
        self.assertEqual(result, {
            "average": 60.5,
            "highest": 80.5,
            "lowest": 40.5,
            "pass_rate": 66.67
        })

    def test_custom_pass_mark(self):
        result = analyze_marks([40, 60, 80], pass_mark=70)
        self.assertEqual(result, {
            "average": 60,
            "highest": 80,
            "lowest": 40,
            "pass_rate": 33.33
        })

    def test_empty_list(self):
        with self.assertRaises(ValueError):
            analyze_marks([])

    def test_text_value(self):
        with self.assertRaises(ValueError):
            analyze_marks([40, "hello", 80])

    def test_mark_below_zero(self):
        with self.assertRaises(ValueError):
            analyze_marks([-1, 50, 80])

    def test_mark_above_100(self):
        with self.assertRaises(ValueError):
            analyze_marks([50, 80, 101])

    def test_invalid_pass_mark(self):
        with self.assertRaises(ValueError):
            analyze_marks([40, 60], pass_mark=101)


if __name__ == "__main__":
    unittest.main()
```

Example usage

```python
print(analyze_marks([40, 60, 80], 50))
```

Output:

```python
{
    'average': 60,
    'highest': 80,
    'lowest': 40,
    'pass_rate': 66.67
}
```

Short explanation

- average: Calculates the sum of all marks divided by the number of marks.
- highest: Finds the maximum mark using max().
- lowest: Finds the minimum mark using min().
- pass_rate: Counts marks greater than or equal to pass_mark, divides by the total number of marks, and converts the result into a percentage.
- Validation: Raises ValueError for invalid input before performing calculations.

The implementation uses only Python built-in functions and requires no external libraries.
