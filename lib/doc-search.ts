/** Document-list search. Free of React imports so `node --test` runs it directly. */

/** True when a document or folder path contains the search text, ignoring case. */
export function matchesSearch(path: string, query: string): boolean {
  return path.toLowerCase().includes(query.trim().toLowerCase());
}
