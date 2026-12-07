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
