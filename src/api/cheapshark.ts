import type { Deal, Store, GameInfo } from '../types';

const BASE = 'https://www.cheapshark.com/api/1.0';

export interface DealQuery {
  title?: string;
  storeID?: string;
  sortBy?: string;
  pageNumber?: number;
  pageSize?: number;
}


export async function getDeals(query: DealQuery = {}): Promise<Deal[]> {
  const params = new URLSearchParams();
  params.set('pageSize', String(query.pageSize ?? 24));
  if (query.title) params.set('title', query.title);
  if (query.storeID) params.set('storeID', query.storeID);
  if (query.sortBy) params.set('sortBy', query.sortBy);
  if (query.pageNumber) params.set('pageNumber', String(query.pageNumber));

  const res = await fetch(`${BASE}/deals?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to load deals');
  return res.json();
}


export async function getStores(): Promise<Store[]> {
  const res = await fetch(`${BASE}/stores`);
  if (!res.ok) throw new Error('Failed to load stores');
  return res.json();
}


export async function getGame(id: string): Promise<GameInfo> {
  const res = await fetch(`${BASE}/games?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to load game');
  return res.json();
}
