import statistics

raw_input = input("Enter marks separated by commas: ")

def parse_score(val):
    try:
        num = float(val.strip())
        return num if 0 <= num <= 100 else None
    except ValueError:
        return None

valid_scores = [s for item in raw_input.split(",") if (s := parse_score(item)) is not None]

if not valid_scores:
    print("No valid marks.")
else:
    total_count = len(valid_scores)
    passed_count = sum(1 for s in valid_scores if s >= 50)
    
    stats = {
        "Number of valid marks": f"{total_count}",
        "Average": f"{statistics.mean(valid_scores):.2f}",
        "Highest": f"{max(valid_scores):g}",
        "Lowest": f"{min(valid_scores):g}",
        "Pass rate": f"{(passed_count / total_count) * 100:.1f}%"
    }

    for label, value in stats.items():
        print(f"{label}: {value}")
