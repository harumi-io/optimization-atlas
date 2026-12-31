for (const [i, id] of problemSlots.entries()) {
  if (ids[i] !== id) throw new Error("Missing or misplaced model: " + id);
}
