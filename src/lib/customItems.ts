import type { Item } from "@/data/items";

const STORAGE_KEY = "borrowloop-custom-items";

export function getCustomItems(): Item[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Item[]) : [];
  } catch {
    return [];
  }
}

export function addCustomItem(item: Omit<Item, "id">): Item {
  const items = getCustomItems();
  const maxId = Math.max(0, ...items.map((i) => i.id));
  const newItem: Item = { ...item, id: maxId + 1 };
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...items, newItem])
  );
  return newItem;
}
