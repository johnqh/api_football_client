/**
 * @sudobility/api_football_client - API-Football v3 Client Library
 *
 * React and React Native compatible client for API-Football v3 API.
 * Uses dependency injection for network requests and Zustand for local caching.
 *
 * Note: Types from @sudobility/types are not re-exported.
 * Import them directly from @sudobility/types as a peer dependency.
 *
 * @example
 * ```typescript
 * import { ApiFootballClient, createApiFootballStore } from '@sudobility/api_football_client';
 * import type { NetworkClient } from '@sudobility/types';
 *
 * // Create client with your network implementation
 * const client = new ApiFootballClient(networkClient, {
 *   apiKey: 'YOUR_API_KEY',
 * });
 *
 * // Fetch leagues
 * const leagues = await client.getLeagues({ country: 'England' });
 *
 * // Use store for caching
 * const store = createApiFootballStore();
 * store.getState().setLeagues('england', leagues.response);
 * ```
 */

// Export network client and factory
export * from "./network";

// Export store and cache utilities
export * from "./store";

// Export all types
export * from "./types";

// Export utilities
export * from "./utils";
