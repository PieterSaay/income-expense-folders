import { useCallback, useEffect, useState } from "react";
import { seedFolders } from "../data/folders";
import type { Folder } from "../types";

const STORAGE_KEY = "income-expense-folders/folders";

const palette = ["#e07a5f", "#3d5a80", "#8367c7", "#2a9d8f", "#e9c46a", "#f4a261", "#457b9d"];

function isFolder(value: unknown): value is Folder {
  if (typeof value !== "object" || value === null) return false;
  const folder = value as Record<string, unknown>;
  return (
    typeof folder.id === "string" &&
    typeof folder.name === "string" &&
    typeof folder.color === "string" &&
    typeof folder.budget === "number"
  );
}

function load(): Folder[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return Array.isArray(saved) && saved.every(isFolder) ? saved : seedFolders;
  } catch {
    return seedFolders;
  }
}

/** Folders and their monthly budgets, saved in the browser. */
export function useFolders() {
  const [folders, setFolders] = useState<Folder[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(folders));
  }, [folders]);

  const createFolder = useCallback((name: string, budget: number) => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `folder-${Date.now()}`;
    setFolders((prev) =>
      prev.some((f) => f.id === id)
        ? prev
        : [...prev, { id, name, color: palette[prev.length % palette.length], budget }],
    );
  }, []);

  const updateBudget = useCallback((folderId: string, budget: number) => {
    setFolders((prev) => prev.map((f) => (f.id === folderId ? { ...f, budget } : f)));
  }, []);

  return { folders, createFolder, updateBudget };
}
