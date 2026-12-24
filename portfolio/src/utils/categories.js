/** Turns a project's `category` into a list, so a project can have one or many. */
export function toCategories(category) {
  if (Array.isArray(category)) return category.map((item) => String(item).trim()).filter(Boolean);
  if (typeof category === 'string' && category.trim()) return [category.trim()];
  return [];
}
