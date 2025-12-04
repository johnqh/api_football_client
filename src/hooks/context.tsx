/**
 * @module hooks/context
 * @description React context for API-Football client
 *
 * Provides the ApiFootballClient instance to all hooks via React context.
 * Must wrap your app with ApiFootballProvider to use the hooks.
 *
 * @example
 * ```typescript
 * import { ApiFootballProvider } from "@sudobility/api_football_client";
 *
 * function App() {
 *   return (
 *     <ApiFootballProvider client={apiFootballClient}>
 *       <YourApp />
 *     </ApiFootballProvider>
 *   );
 * }
 * ```
 */

import React, { createContext, type ReactNode, useContext } from "react";
import type { ApiFootballClient } from "../network/api-football-client";

/**
 * Context value containing the API client
 */
interface ApiFootballContextValue {
  client: ApiFootballClient;
}

/**
 * React context for API-Football client
 * @internal
 */
const ApiFootballContext = createContext<ApiFootballContextValue | null>(null);

/**
 * Props for ApiFootballProvider
 */
export interface ApiFootballProviderProps {
  /** The ApiFootballClient instance to provide */
  client: ApiFootballClient;
  /** Child components */
  children: ReactNode;
}

/**
 * Provider component for API-Football hooks
 *
 * Wrap your application with this provider to enable API-Football hooks.
 * You must also wrap with QueryClientProvider from @tanstack/react-query.
 *
 * @param props - Provider props including client and children
 * @returns Provider component
 *
 * @example
 * ```typescript
 * import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
 * import { ApiFootballProvider, ApiFootballClient } from "@sudobility/api_football_client";
 *
 * const queryClient = new QueryClient();
 * const apiClient = new ApiFootballClient(networkClient, { apiKey: "YOUR_KEY" });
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
export function ApiFootballProvider({
  client,
  children,
}: ApiFootballProviderProps) {
  return (
    <ApiFootballContext.Provider value={{ client }}>
      {children}
    </ApiFootballContext.Provider>
  );
}

/**
 * Hook to access the ApiFootballClient from context
 *
 * @returns The ApiFootballClient instance
 * @throws Error if used outside of ApiFootballProvider
 *
 * @example
 * ```typescript
 * function MyComponent() {
 *   const client = useApiFootballClient();
 *   // Use client directly if needed
 * }
 * ```
 */
export function useApiFootballClient(): ApiFootballClient {
  const context = useContext(ApiFootballContext);
  if (!context) {
    throw new Error(
      "useApiFootballClient must be used within an ApiFootballProvider",
    );
  }
  return context.client;
}
