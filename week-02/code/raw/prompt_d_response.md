# Prompt D — full response, copied verbatim from the chat

**Prompt:**

```
You are a Python developer. Write one Python function, analyze_marks(marks, pass_mark=50), plus unittest tests for it, in a single code block. Requirements: (1) marks is a list or tuple of numbers; accept int and float, reject bool and anything else (strings like "60" are NOT converted) with ValueError. (2) Every mark must be between 0 and 100 inclusive, otherwise ValueError; an empty marks list raises ValueError. (3) Return exactly one dict with exactly these four keys: "average" (mean of marks), "highest" (max mark, returned unchanged), "lowest" (min mark, returned unchanged), "pass_rate" (percentage 0-100 of marks that pass). (4) A mark passes when mark >= pass_mark, so a mark equal to pass_mark passes. (5) Rounding: round average and pass_rate to 2 decimal places with round(x, 2); do not round highest or lowest. (6) Only the three ValueError cases above are required; do not validate pass_mark and do not add any other checks or features. (7) Standard library only; no input(), no printing, no CLI, no file I/O, no classes besides the test class. Worked examples: analyze_marks([40, 60, 80], 50) -> {"average": 60.0, "highest": 80, "lowest": 40, "pass_rate": 66.67}; analyze_marks([49.5, 50], 50) -> {"average": 49.75, "highest": 50, "lowest": 49.5, "pass_rate": 50.0}. Tests must cover: one mark [100], decimals [49.5, 50], custom pass_mark ([40, 60, 80] with 70 -> pass_rate 33.33), mark equal to pass_mark, empty list, text value [40, "60"], and [-1, 50, 101]; put the tests under if __name__ == "__main__": so importing the file does not run them. Before the code, list in at most 3 bullet points any assumption you still had to make. After the code, no more than 3 sentences of explanation.
```

---

Assumptions

- marks must be specifically a list or tuple; other iterables are rejected.
- Numeric values are checked using isinstance(value, (int, float)), with bool explicitly excluded.
- pass_mark is used as provided, without additional validation.

```python
import unittest


def analyze_marks(marks, pass_mark=50):
    if not isinstance(marks, (list, tuple)) or not marks:
        raise ValueError("marks must be a non-empty list or tuple")

    for mark in marks:
        if isinstance(mark, bool) or not isinstance(mark, (int, float)):
            raise ValueError("Every mark must be an int or float")

        if not 0 <= mark <= 100:
            raise ValueError("Every mark must be between 0 and 100")

    average = sum(marks) / len(marks)
    highest = max(marks)
    lowest = min(marks)
    pass_rate = sum(mark >= pass_mark for mark in marks) / len(marks) * 100

    return {
        "average": round(average, 2),
        "highest": highest,
        "lowest": lowest,
        "pass_rate": round(pass_rate, 2)
    }


if __name__ == "__main__":

    class TestAnalyzeMarks(unittest.TestCase):

        def test_one_mark(self):
            self.assertEqual(
                analyze_marks([100]),
                {
                    "average": 100.0,
                    "highest": 100,
                    "lowest": 100,
                    "pass_rate": 100.0
                }
            )

        def test_decimal_marks(self):
            self.assertEqual(
                analyze_marks([49.5, 50]),
                {
                    "average": 49.75,
                    "highest": 50,
                    "lowest": 49.5,
                    "pass_rate": 50.0
                }
            )

        def test_custom_pass_mark(self):
            self.assertEqual(
                analyze_marks([40, 60, 80], 70),
                {
                    "average": 60.0,
                    "highest": 80,
                    "lowest": 40,
                    "pass_rate": 33.33
                }
            )

        def test_mark_equal_to_pass_mark(self):
            result = analyze_marks([50, 60], 50)
            self.assertEqual(result["pass_rate"], 100.0)

        def test_empty_list(self):
            with self.assertRaises(ValueError):
                analyze_marks([])

        def test_text_value(self):
            with self.assertRaises(ValueError):
                analyze_marks([40, "60"])

        def test_out_of_range_marks(self):
            with self.assertRaises(ValueError):
                analyze_marks([-1, 50, 101])

        def test_boolean_value(self):
            with self.assertRaises(ValueError):
                analyze_marks([True, 50])

        def test_non_list_or_tuple(self):
            with self.assertRaises(ValueError):
                analyze_marks({40, 60})

    unittest.main()
```

The function returns exactly four dictionary keys and preserves the original numeric values for highest and lowest. The tests run only when the file is executed directly, not when imported.
