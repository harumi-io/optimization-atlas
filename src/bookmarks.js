// Numeric bookmarks were stored in the original catalog order. Never infer
// their meaning from a sorted or filtered view.
function readBookmarks(storage, available) {
  const raw = storage.getItem("atlas-saved");
  if (raw === null) return [];
  const entries = JSON.parse(raw);
  if (!Array.isArray(entries)) return [];
  const result = [
    ...new Set(
      entries
        .map((key) =>
          Number.isInteger(key) && key >= 0 && key < 59
            ? problemSlots[key]
            : key,
        )
        .filter((id) => typeof id === "string" && available.includes(id)),
    ),
  ];
  if (entries.some(Number.isInteger)) {
    try {
      storage.setItem("atlas-saved", JSON.stringify(result));
    } catch {
      // Read-only storage still permits showing the original bookmarks.
    }
  }
  return result;
}
