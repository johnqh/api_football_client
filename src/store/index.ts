/**
 * Store module exports
 */

export {
  createApiFootballStore,
  useApiFootballStore,
  type ApiFootballState,
} from "./api-football-store";

export {
  DEFAULT_CACHE_TTL,
  createCacheEntry,
  isCacheValid,
  getRemainingTTL,
  generateCacheKey,
  createLocalStorageAdapter,
  type CachedData,
  type StorageAdapter,
} from "./cache-utils";
