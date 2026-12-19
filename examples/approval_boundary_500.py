"""Offline Python 3 demo. Run with python3 approval_boundary_500.py.

An order can be created while it awaits approval. For this example the order
requires approval exactly when the amount is at least EUR 500. No live API.
Amounts are integer cents. Expected decisions are fixed before execution.
"""
from operator import ge, gt

CASES = [(49_999, False), (50_000, True), (50_001, True)]


def create_order(cents, compare):
    return 201, {"approval_required": compare(cents, 50_000)}


def run():
    failures = []
    print("Rule   EUR     Expected   Actual   Status only   Status + approval")
    for symbol, compare in ((">=", ge), (">", gt)):
        for cents, expected in CASES:
            status, body = create_order(cents, compare)
            actual = body["approval_required"]
            status_ok = status == 201
            both_ok = status_ok and actual is expected
            if not status_ok:
                raise RuntimeError("The mock order was not created")
            if not both_ok:
                failures.append((symbol, cents))
            amount = f"{cents // 100}.{cents % 100:02d}"
            print(f"{symbol:<6} {amount}  {str(expected):<10} {str(actual):<8} "
                  f"{'PASS' if status_ok else 'FAIL':<13} {'PASS' if both_ok else 'FAIL'}")
    if failures != [(">", 50_000)]:
        raise RuntimeError(f"Unexpected failures: {failures}")
    print("Demo verified. Only the approval check detected the changed rule at EUR 500.")


if __name__ == "__main__":
    run()
