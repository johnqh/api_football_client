/**
 * Utility functions for building URL query parameters
 */

import type { Optional } from "@sudobility/types";

/**
 * Creates a URL search params builder that handles arrays and optional values
 */
export const createQueryParams = () => {
  const params: Record<string, string[]> = {};

  return {
    /**
     * Append a parameter value
     */
    append: (key: string, value: Optional<string | number | boolean>) => {
      if (value === undefined || value === null) {
        return;
      }
      if (!params[key]) {
        params[key] = [];
      }
      params[key].push(String(value));
    },

    /**
     * Set a parameter (replaces existing values)
     */
    set: (key: string, value: Optional<string | number | boolean>) => {
      if (value === undefined || value === null) {
        delete params[key];
        return;
      }
      params[key] = [String(value)];
    },

    /**
     * Add multiple parameters from an object
     */
    addParams: (obj: Record<string, Optional<string | number | boolean>>) => {
      Object.entries(obj).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (!params[key]) {
            params[key] = [];
          }
          params[key].push(String(value));
        }
      });
    },

    /**
     * Convert to query string
     */
    toString: () => {
      return Object.entries(params)
        .flatMap(([key, values]) =>
          values.map(
            (value) =>
              `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
          ),
        )
        .join("&");
    },

    /**
     * Check if any parameters exist
     */
    isEmpty: () => Object.keys(params).length === 0,
  };
};

/**
 * Build query string from params object
 * Accepts any object with string/number/boolean values
 */
export const buildQueryString = (params: object): string => {
  const builder = createQueryParams();
  builder.addParams(
    params as unknown as Record<string, Optional<string | number | boolean>>,
  );
  const query = builder.toString();
  return query ? `?${query}` : "";
};
