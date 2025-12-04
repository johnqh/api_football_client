/**
 * @module hooks
 * @description React hooks for API-Football with React Query and Zustand caching
 *
 * All hooks integrate with React Query for data fetching and Zustand for
 * persistent caching. Cached data is automatically used as initial data
 * when available and valid.
 *
 * @example
 * ```typescript
 * import {
 *   ApiFootballProvider,
 *   useLeagues,
 *   useFixtures,
 *   useStandings,
 *   apiFootballKeys,
 * } from "@sudobility/api_football_client";
 * import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
 *
 * const queryClient = new QueryClient();
 * const apiClient = new ApiFootballClient(networkClient, { apiKey: "KEY" });
 *
 * function App() {
 *   return (
 *     <QueryClientProvider client={queryClient}>
 *       <ApiFootballProvider client={apiClient}>
 *         <YourApp />
 *       </ApiFootballProvider>
 *     </QueryClientProvider>
 *   );
 * }
 * ```
 */

// Context and provider
export { ApiFootballProvider, useApiFootballClient } from "./context";
export type { ApiFootballProviderProps } from "./context";

// Types and keys
export { apiFootballKeys } from "./types";
export type {
  UseApiFootballQueryOptions,
  UseApiFootballQueryOptionsRequired,
} from "./types";

// General hooks
export { useTimezone, useCountries, useSeasons } from "./use-general";

// Leagues hooks
export { useLeagues } from "./use-leagues";

// Teams hooks
export { useTeams, useTeamStatistics, useVenues } from "./use-teams";

// Standings hooks
export { useStandings } from "./use-standings";

// Fixtures hooks
export {
  useFixtures,
  useFixturesHeadToHead,
  useFixtureStatistics,
  useFixtureEvents,
  useFixtureLineups,
  useFixturePlayers,
} from "./use-fixtures";

// Players hooks
export {
  usePlayers,
  usePlayersSeasons,
  useSquads,
  useTopScorers,
  useTopAssists,
  useTopCards,
} from "./use-players";

// Other hooks
export {
  useTransfers,
  useTrophies,
  useSidelined,
  useCoaches,
  useInjuries,
} from "./use-others";
