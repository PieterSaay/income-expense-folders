# Decisions

## 2026-12-30: Save folders and budgets in the browser
**Decision:** Folders and budgets are kept in `localStorage`, next to the folder assignments. Damaged data is replaced by the starting folders.

**Why:** They were lost on every refresh, while the assignments that point to them were kept.

**Trade-off:** The data stays in one browser on one device.

The entries below were recorded on 2026-12-30 from the README, code and git history.

## Folders work like labels
**Decision:** A transaction can belong to several folders.

**Why:** A fuel purchase paid by debit order is both "Petrol" and "Debit Orders".

**Trade-off:** One transaction can count against more than one budget.

## Sample data instead of a bank connection
**Decision:** Transactions are generated, and are the same on every run.

**Why:** The idea can be tried without real bank data.
