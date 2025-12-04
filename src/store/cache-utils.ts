/**
 * Cache utility functions for timestamp-based cache invalidation
 */

import type { Optional } from "@sudobility/types";

/**
 * Default cache TTL in milliseconds (5 minutes)
 */
export const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

/**
 * Cached data wrapper with timestamp
 */
export interface CachedData<T> {
  /** The cached data */
  data: T;
  /** Timestamp when data was cached (Unix milliseconds) */
  timestamp: number;
  /** Cache key for identification */
  key: string;
}

/**
 * Create a cache entry with current timestamp
 */
export const createCacheEntry = <T>(key: string, data: T): CachedData<T> => ({
  data,
  timestamp: Date.now(),
  key,
});

/**
 * Check if cached data is still valid
 */
export const isCacheValid = (
  timestamp: number,
  ttl: number = DEFAULT_CACHE_TTL,
): boolean => {
  const now = Date.now();
  return now - timestamp < ttl;
};

/**
 * Get remaining TTL for a cache entry
 */
export const getRemainingTTL = (
  timestamp: number,
  ttl: number = DEFAULT_CACHE_TTL,
): number => {
  const remaining = ttl - (Date.now() - timestamp);
  return Math.max(0, remaining);
};

/**
 * Generate a cache key from parameters
 */
export const generateCacheKey = (
  prefix: string,
  params?: Optional<Record<string, unknown>>,
): string => {
  if (!params || Object.keys(params).length === 0) {
    return prefix;
  }

  const sortedParams = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== null)
    .sort()
    .map((key) => `${key}=${String(params[key])}`)
    .join("&");

  return sortedParams ? `${prefix}:${sortedParams}` : prefix;
};

/**
 * Storage adapter interface for cross-platform persistence
 */
export interface StorageAdapter {
  getItem: (name: string) => Promise<string | null> | string | null;
  setItem: (name: string, value: string) => Promise<void> | void;
  removeItem: (name: string) => Promise<void> | void;
}

/**
 * Default localStorage adapter for web
 */
export const createLocalStorageAdapter = (): StorageAdapter => ({
  getItem: (name: string) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name: string, value: string) => {
    try {
      localStorage.setItem(name, value);
    } catch {
      // localStorage not available or quota exceeded
    }
  },
  removeItem: (name: string) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // localStorage not available
    }
  },
});
