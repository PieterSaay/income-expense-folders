# Decisions

Recorded on 2026-12-30 from the README, code and git history.

## Folders work like labels
**Decision:** A transaction can belong to several folders.

**Why:** A fuel purchase paid by debit order is both "Petrol" and "Debit Orders".

**Trade-off:** One transaction can count against more than one budget.

## Sample data instead of a bank connection
**Decision:** Transactions are generated, and are the same on every run.

**Why:** The idea can be tried without real bank data.
