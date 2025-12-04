/**
 * @module hooks/use-others
 * @description React hooks for transfers, trophies, sidelined, coaches, and injuries
 */

import { useQuery } from "@tanstack/react-query";
import { useApiFootballClient } from "./context";
import { useApiFootballStore } from "../store";
import { generateCacheKey } from "../store/cache-utils";
import {
  apiFootballKeys,
  type UseApiFootballQueryOptionsRequired,
} from "./types";
import type {
  Coach,
  CoachsParams,
  InjuriesParams,
  Injury,
  Sidelined,
  SidelinedParams,
  TransferResponse,
  TransfersParams,
  TrophiesParams,
  Trophy,
} from "../types";

/**
 * Hook to fetch player transfers
 *
 * @param options - Query options with player or team param
 * @returns Query result with transfer data
 *
 * @example
 * ```typescript
 * // Get player transfers
 * function PlayerTransfers({ playerId }: Props) {
 *   const { data } = useTransfers({ params: { player: playerId } });
 *   const transfers = data?.response[0]?.transfers;
 *   // ...
 * }
 *
 * // Get team transfers
 * function TeamTransfers({ teamId }: Props) {
 *   const { data } = useTransfers({ params: { team: teamId } });
 *   // ...
 * }
 * ```
 */
export function useTransfers(
  options: UseApiFootballQueryOptionsRequired<
    TransferResponse,
    TransfersParams
  >,
) {
  const client = useApiFootballClient();
  const { getTransfers, setTransfers, cacheTTL } = useApiFootballStore();
  const { params, ...queryOptions } = options;
  const cacheKey = generateCacheKey(
    "transfers",
    params as unknown as Record<string, unknown>,
  );

  return useQuery({
    queryKey: apiFootballKeys.transfers.list(params),
    queryFn: async () => {
      const response = await client.getTransfers(params);
      setTransfers(cacheKey, response.response);
      return response;
    },
    initialData: () => {
      const cached = getTransfers(cacheKey);
      if (cached) {
        return {
          get: "transfers",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: cached.length,
          paging: { current: 1, total: 1 },
          response: cached,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...queryOptions,
  });
}

/**
 * Hook to fetch trophies
 *
 * @param options - Query options with player or coach param
 * @returns Query result with trophy data
 *
 * @example
 * ```typescript
 * function PlayerTrophies({ playerId }: Props) {
 *   const { data } = useTrophies({ params: { player: playerId } });
 *
 *   return (
 *     <List>
 *       {data?.response.map((trophy, i) => (
 *         <Item key={i}>
 *           {trophy.league} - {trophy.season}
 *         </Item>
 *       ))}
 *     </List>
 *   );
 * }
 * ```
 */
export function useTrophies(
  options: UseApiFootballQueryOptionsRequired<Trophy, TrophiesParams>,
) {
  const client = useApiFootballClient();
  const { getTrophies, setTrophies, cacheTTL } = useApiFootballStore();
  const { params, ...queryOptions } = options;
  const cacheKey = generateCacheKey(
    "trophies",
    params as unknown as Record<string, unknown>,
  );

  return useQuery({
    queryKey: apiFootballKeys.trophies.list(params),
    queryFn: async () => {
      const response = await client.getTrophies(params);
      setTrophies(cacheKey, response.response);
      return response;
    },
    initialData: () => {
      const cached = getTrophies(cacheKey);
      if (cached) {
        return {
          get: "trophies",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: cached.length,
          paging: { current: 1, total: 1 },
          response: cached,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...queryOptions,
  });
}

/**
 * Hook to fetch sidelined players (injured/suspended)
 *
 * @param options - Query options with player or coach param
 * @returns Query result with sidelined data
 *
 * @example
 * ```typescript
 * function PlayerInjuryHistory({ playerId }: Props) {
 *   const { data } = useSidelined({ params: { player: playerId } });
 *   // ...
 * }
 * ```
 */
export function useSidelined(
  options: UseApiFootballQueryOptionsRequired<Sidelined, SidelinedParams>,
) {
  const client = useApiFootballClient();
  const { getSidelined, setSidelined, cacheTTL } = useApiFootballStore();
  const { params, ...queryOptions } = options;
  const cacheKey = generateCacheKey(
    "sidelined",
    params as unknown as Record<string, unknown>,
  );

  return useQuery({
    queryKey: apiFootballKeys.sidelined.list(params),
    queryFn: async () => {
      const response = await client.getSidelined(params);
      setSidelined(cacheKey, response.response);
      return response;
    },
    initialData: () => {
      const cached = getSidelined(cacheKey);
      if (cached) {
        return {
          get: "sidelined",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: cached.length,
          paging: { current: 1, total: 1 },
          response: cached,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...queryOptions,
  });
}

/**
 * Hook to fetch coach information
 *
 * @param options - Query options with id, team, or search param
 * @returns Query result with coach data
 *
 * @example
 * ```typescript
 * // Get team's coach
 * function TeamCoach({ teamId }: Props) {
 *   const { data } = useCoaches({ params: { team: teamId } });
 *   const coach = data?.response[0];
 *   // ...
 * }
 *
 * // Search coaches
 * function CoachSearch({ search }: Props) {
 *   const { data } = useCoaches({ params: { search } });
 *   // ...
 * }
 * ```
 */
export function useCoaches(
  options: UseApiFootballQueryOptionsRequired<Coach, CoachsParams>,
) {
  const client = useApiFootballClient();
  const { getCoaches, setCoaches, cacheTTL } = useApiFootballStore();
  const { params, ...queryOptions } = options;
  const cacheKey = generateCacheKey(
    "coaches",
    params as unknown as Record<string, unknown>,
  );

  return useQuery({
    queryKey: apiFootballKeys.coaches.list(params),
    queryFn: async () => {
      const response = await client.getCoachs(params);
      setCoaches(cacheKey, response.response);
      return response;
    },
    initialData: () => {
      const cached = getCoaches(cacheKey);
      if (cached) {
        return {
          get: "coachs",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: cached.length,
          paging: { current: 1, total: 1 },
          response: cached,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...queryOptions,
  });
}

/**
 * Hook to fetch injuries
 *
 * @param options - Query options with league/season, fixture, team, or player params
 * @returns Query result with injury data
 *
 * @example
 * ```typescript
 * // Get team injuries
 * function TeamInjuries({ teamId, season }: Props) {
 *   const { data } = useInjuries({
 *     params: { team: teamId, season },
 *   });
 *   // ...
 * }
 *
 * // Get fixture injuries
 * function MatchInjuries({ fixtureId }: Props) {
 *   const { data } = useInjuries({ params: { fixture: fixtureId } });
 *   // ...
 * }
 * ```
 */
export function useInjuries(
  options: UseApiFootballQueryOptionsRequired<Injury, InjuriesParams>,
) {
  const client = useApiFootballClient();
  const { params, ...queryOptions } = options;

  return useQuery({
    queryKey: apiFootballKeys.injuries.list(params),
    queryFn: () => client.getInjuries(params),
    staleTime: 60 * 60 * 1000, // Injuries update less frequently, cache for 1h
    ...queryOptions,
  });
}
