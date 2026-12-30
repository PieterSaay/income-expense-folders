import { useMemo, useState } from "react";
import "./App.css";
import { Sidebar } from "./components/Sidebar";
import { TransactionList } from "./components/TransactionList";
import { generateTransactions } from "./data/generateTransactions";
import { useFolderAssignments } from "./hooks/useFolderAssignments";
import { useFolders } from "./hooks/useFolders";

function App() {
  const transactions = useMemo(() => generateTransactions(3), []);
  const { folders, createFolder, updateBudget } = useFolders();
  const { assignments, assignToFolder, removeFromFolder, clearFolders } = useFolderAssignments();
  const [selectedView, setSelectedView] = useState("all");
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const visibleTransactions = transactions.filter((t) => {
    const folderIds = assignments[t.id] ?? [];
    if (selectedView === "all") return true;
    if (selectedView === "unfiled") return folderIds.length === 0;
    return folderIds.includes(selectedView);
  });

  function handleDropOnFolder(transactionId: string, folderId: string) {
    if (folderId === "unfiled") clearFolders(transactionId);
    else assignToFolder(transactionId, folderId);
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Transaction Folders</h1>
        <p>Synthetic ledger — allocate your salary into folder budgets, then drag spending onto a folder to track it.</p>
      </header>
      <div className="app-body">
        <Sidebar
          folders={folders}
          transactions={transactions}
          assignments={assignments}
          selectedView={selectedView}
          onSelectView={setSelectedView}
          onDropOnFolder={handleDropOnFolder}
          onCreateFolder={createFolder}
          onUpdateBudget={updateBudget}
        />
        <main className="main-panel">
          <TransactionList
            transactions={visibleTransactions}
            folders={folders}
            assignments={assignments}
            draggingId={draggingId}
            onDragStart={setDraggingId}
            onDragEnd={() => setDraggingId(null)}
            onRemoveFromFolder={removeFromFolder}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
