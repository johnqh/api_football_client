/**
 * @module hooks/use-general
 * @description React hooks for general API-Football endpoints
 *
 * Includes hooks for timezones, countries, and seasons.
 */

import { useQuery } from "@tanstack/react-query";
import { useApiFootballClient } from "./context";
import { useApiFootballStore } from "../store";
import { apiFootballKeys, type UseApiFootballQueryOptions } from "./types";
import type { CountriesParams, Country, Timezone } from "../types";

/**
 * Hook to fetch available timezones
 *
 * Caches results in Zustand store for persistence.
 *
 * @param options - React Query options
 * @returns Query result with timezone data
 *
 * @example
 * ```typescript
 * function TimezoneSelector() {
 *   const { data, isLoading, error } = useTimezone();
 *
 *   if (isLoading) return <Spinner />;
 *   if (error) return <Error message={error.message} />;
 *
 *   return (
 *     <Select>
 *       {data?.response.map((tz) => (
 *         <Option key={tz} value={tz}>{tz}</Option>
 *       ))}
 *     </Select>
 *   );
 * }
 * ```
 */
export function useTimezone(
  options?: UseApiFootballQueryOptions<Timezone, void>,
) {
  const client = useApiFootballClient();
  const { timezones, setTimezones, isCacheValid, cacheTTL } =
    useApiFootballStore();

  return useQuery({
    queryKey: apiFootballKeys.timezone(),
    queryFn: async () => {
      const response = await client.getTimezone();
      // Cache in Zustand
      setTimezones(response.response);
      return response;
    },
    initialData: () => {
      // Check Zustand cache first
      if (timezones && isCacheValid(timezones.timestamp)) {
        return {
          get: "timezone",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: timezones.data.length,
          paging: { current: 1, total: 1 },
          response: timezones.data,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...options,
  });
}

/**
 * Hook to fetch countries
 *
 * Caches results in Zustand store for persistence.
 *
 * @param options - Query options including optional filter params
 * @returns Query result with country data
 *
 * @example
 * ```typescript
 * // Get all countries
 * function CountryList() {
 *   const { data, isLoading } = useCountries();
 *   // ...
 * }
 *
 * // Search countries
 * function CountrySearch({ search }: { search: string }) {
 *   const { data } = useCountries({ params: { search } });
 *   // ...
 * }
 * ```
 */
export function useCountries(
  options?: UseApiFootballQueryOptions<Country, CountriesParams>,
) {
  const client = useApiFootballClient();
  const { countries, setCountries, isCacheValid, cacheTTL } =
    useApiFootballStore();
  const params = options?.params;

  return useQuery({
    queryKey: apiFootballKeys.countries.list(params),
    queryFn: async () => {
      const response = await client.getCountries(params);
      // Only cache when no params (full list)
      if (!params || Object.keys(params).length === 0) {
        setCountries(response.response);
      }
      return response;
    },
    initialData: () => {
      // Only use cache for full list
      if (!params || Object.keys(params).length === 0) {
        if (countries && isCacheValid(countries.timestamp)) {
          return {
            get: "countries",
            parameters: {} as Record<string, string>,
            errors: [] as string[],
            results: countries.data.length,
            paging: { current: 1, total: 1 },
            response: countries.data,
          };
        }
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...options,
  });
}

/**
 * Hook to fetch available seasons
 *
 * Caches results in Zustand store for persistence.
 *
 * @param options - React Query options
 * @returns Query result with season years
 *
 * @example
 * ```typescript
 * function SeasonSelector() {
 *   const { data, isLoading } = useSeasons();
 *
 *   const currentSeason = data?.response
 *     ? Math.max(...data.response)
 *     : new Date().getFullYear();
 *
 *   return (
 *     <Select defaultValue={currentSeason}>
 *       {data?.response.map((year) => (
 *         <Option key={year} value={year}>{year}</Option>
 *       ))}
 *     </Select>
 *   );
 * }
 * ```
 */
export function useSeasons(options?: UseApiFootballQueryOptions<number, void>) {
  const client = useApiFootballClient();
  const { seasons, setSeasons, isCacheValid, cacheTTL } = useApiFootballStore();

  return useQuery({
    queryKey: apiFootballKeys.seasons(),
    queryFn: async () => {
      const response = await client.getSeasons();
      // Cache in Zustand
      setSeasons(response.response);
      return response;
    },
    initialData: () => {
      if (seasons && isCacheValid(seasons.timestamp)) {
        return {
          get: "leagues/seasons",
          parameters: {} as Record<string, string>,
          errors: [] as string[],
          results: seasons.data.length,
          paging: { current: 1, total: 1 },
          response: seasons.data,
        };
      }
      return undefined;
    },
    staleTime: cacheTTL,
    ...options,
  });
}
