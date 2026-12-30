# Transaction Folders (repo: income-expense-folders)

Prototype for sorting bank transactions into folders by drag and drop, with a monthly budget per folder. Uses generated sample data only.

## Stack
- React 19, TypeScript, Vite, oxlint
- Folders, budgets and folder assignments are saved in `localStorage`. There is no backend.
- Tests: Vitest and Testing Library

## Commands
- `npm install`: once per clone
- `npm run dev`, `npm run build` (includes the type check), `npm run preview`
- `npm run lint`
- `npm test`

## Rules
- A transaction can be in zero, one or several folders (`Record<transactionId, folderId[]>`). Don't assume one.
- Transactions are read-only. Folder assignments are stored separately.
- Sample data must stay the same on every run (`src/data/generateTransactions.ts`).
- Never commit real bank data.

## Gotchas
- Sample transaction ids (`txn-1`, `txn-2`) are counted from the oldest month shown. In a new month they point to other transactions, so saved assignments move with them. Real data needs ids that never change.
- There is no `main` branch. The default is `claude/transaction-folder-organization-ttno2e`.

## Current focus
Not set. The README suggests rules that file transactions automatically as the next step.
