import type { StockCatalog } from '../lib/types';
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || ''
).replace(/\/$/, '');
/** Loads the list of stocks the user can pick from. */
export async function fetchCatalog(signal?: AbortSignal): Promise<StockCatalog> {
  const response = await fetch(`${API_BASE_URL}/api/stocks`, { signal });
  if (!response.ok) throw new Error(`Could not load stocks (${response.status})`);
  return (await response.json()) as StockCatalog;
}
