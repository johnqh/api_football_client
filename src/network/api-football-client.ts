/**
 * API-Football Client
 *
 * A TypeScript client for the API-Football v3 API.
 * Uses dependency injection for network requests.
 */

import type { NetworkClient } from "@sudobility/types";
import type {
  ApiFootballConfig,
  ApiFootballResponse,
  Coach,
  CoachsParams,
  CountriesParams,
  Country,
  FixtureEvent,
  FixtureEventsParams,
  FixtureLineup,
  FixtureLineupsParams,
  FixturePlayersParams,
  FixturePlayerStats,
  FixtureResponse,
  FixturesParams,
  FixtureStatistics,
  FixtureStatisticsParams,
  HeadToHeadParams,
  InjuriesParams,
  Injury,
  LeagueResponse,
  LeaguesParams,
  PlayerResponse,
  PlayersParams,
  PlayersSeasonParams,
  Sidelined,
  SidelinedParams,
  SquadResponse,
  SquadsParams,
  StandingsParams,
  StandingsResponse,
  TeamResponse,
  TeamsParams,
  TeamStatistics,
  TeamStatisticsParams,
  Timezone,
  TopAssistsParams,
  TopCardsParams,
  TopScorersParams,
  TransferResponse,
  TransfersParams,
  TrophiesParams,
  Trophy,
  Venue,
  VenuesParams,
} from "../types";
import { buildQueryString } from "../utils/query-params";
import {
  API_FOOTBALL_BASE_URL,
  DEFAULT_HEADERS,
  ENDPOINTS,
  RAPIDAPI_HOST,
} from "./endpoints";

/**
 * API-Football Client class
 *
 * Provides methods for all API-Football v3 endpoints.
 * Uses NetworkClient from @sudobility/di for network requests.
 */
export class ApiFootballClient {
  private baseUrl: string;
  private networkClient: NetworkClient;
  private headers: Record<string, string>;

  /**
   * Create a new ApiFootballClient instance
   *
   * @param networkClient - NetworkClient instance for making HTTP requests
   * @param config - API configuration including API key
   */
  constructor(networkClient: NetworkClient, config: ApiFootballConfig) {
    this.networkClient = networkClient;
    this.baseUrl = config.baseUrl || API_FOOTBALL_BASE_URL;

    // Set up authentication headers
    if (config.useRapidApi && config.rapidApiHost) {
      this.headers = {
        ...DEFAULT_HEADERS,
        "x-rapidapi-host": config.rapidApiHost || RAPIDAPI_HOST,
        "x-rapidapi-key": config.apiKey,
      };
    } else {
      this.headers = {
        ...DEFAULT_HEADERS,
        "x-apisports-key": config.apiKey,
      };
    }
  }

  /**
   * Make a GET request to the API
   */
  private async request<T>(endpoint: string): Promise<ApiFootballResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    const response = await this.networkClient.get<ApiFootballResponse<T>>(url, {
      headers: this.headers,
    });

    if (response.data === undefined || response.data === null) {
      throw new Error("No data received from API-Football");
    }

    // Check for API errors
    const data = response.data as ApiFootballResponse<T>;
    if (data.errors && Object.keys(data.errors).length > 0) {
      const errorMsg = Array.isArray(data.errors)
        ? data.errors.join(", ")
        : Object.values(data.errors).join(", ");
      throw new Error(`API-Football error: ${errorMsg}`);
    }

    return data;
  }

  // ============================================================================
  // General Endpoints
  // ============================================================================

  /**
   * Get all available timezones
   */
  async getTimezone(): Promise<ApiFootballResponse<Timezone>> {
    return this.request<Timezone>(ENDPOINTS.TIMEZONE);
  }

  /**
   * Get all available countries
   */
  async getCountries(
    params?: CountriesParams,
  ): Promise<ApiFootballResponse<Country>> {
    const query = params ? buildQueryString(params) : "";
    return this.request<Country>(`${ENDPOINTS.COUNTRIES}${query}`);
  }

  // ============================================================================
  // Leagues Endpoints
  // ============================================================================

  /**
   * Get all available seasons
   */
  async getSeasons(): Promise<ApiFootballResponse<number>> {
    return this.request<number>(ENDPOINTS.LEAGUES_SEASONS);
  }

  /**
   * Get leagues
   */
  async getLeagues(
    params?: LeaguesParams,
  ): Promise<ApiFootballResponse<LeagueResponse>> {
    const query = params ? buildQueryString(params) : "";
    return this.request<LeagueResponse>(`${ENDPOINTS.LEAGUES}${query}`);
  }

  // ============================================================================
  // Teams Endpoints
  // ============================================================================

  /**
   * Get teams
   */
  async getTeams(
    params: TeamsParams,
  ): Promise<ApiFootballResponse<TeamResponse>> {
    const query = buildQueryString(params);
    return this.request<TeamResponse>(`${ENDPOINTS.TEAMS}${query}`);
  }

  /**
   * Get team statistics
   */
  async getTeamStatistics(
    params: TeamStatisticsParams,
  ): Promise<ApiFootballResponse<TeamStatistics>> {
    const query = buildQueryString(params);
    return this.request<TeamStatistics>(
      `${ENDPOINTS.TEAMS_STATISTICS}${query}`,
    );
  }

  /**
   * Get venues/stadiums
   */
  async getVenues(params?: VenuesParams): Promise<ApiFootballResponse<Venue>> {
    const query = params ? buildQueryString(params) : "";
    return this.request<Venue>(`${ENDPOINTS.VENUES}${query}`);
  }

  // ============================================================================
  // Standings Endpoints
  // ============================================================================

  /**
   * Get standings for a league/season
   */
  async getStandings(
    params: StandingsParams,
  ): Promise<ApiFootballResponse<StandingsResponse>> {
    const query = buildQueryString(params);
    return this.request<StandingsResponse>(`${ENDPOINTS.STANDINGS}${query}`);
  }

  // ============================================================================
  // Fixtures Endpoints
  // ============================================================================

  /**
   * Get fixtures
   */
  async getFixtures(
    params?: FixturesParams,
  ): Promise<ApiFootballResponse<FixtureResponse>> {
    const query = params ? buildQueryString(params) : "";
    return this.request<FixtureResponse>(`${ENDPOINTS.FIXTURES}${query}`);
  }

  /**
   * Get head to head fixtures between two teams
   */
  async getFixturesHeadToHead(
    params: HeadToHeadParams,
  ): Promise<ApiFootballResponse<FixtureResponse>> {
    const query = buildQueryString(params);
    return this.request<FixtureResponse>(
      `${ENDPOINTS.FIXTURES_HEAD_TO_HEAD}${query}`,
    );
  }

  /**
   * Get fixture statistics
   */
  async getFixtureStatistics(
    params: FixtureStatisticsParams,
  ): Promise<ApiFootballResponse<FixtureStatistics>> {
    const query = buildQueryString(params);
    return this.request<FixtureStatistics>(
      `${ENDPOINTS.FIXTURES_STATISTICS}${query}`,
    );
  }

  /**
   * Get fixture events (goals, cards, substitutions, VAR)
   */
  async getFixtureEvents(
    params: FixtureEventsParams,
  ): Promise<ApiFootballResponse<FixtureEvent>> {
    const query = buildQueryString(params);
    return this.request<FixtureEvent>(`${ENDPOINTS.FIXTURES_EVENTS}${query}`);
  }

  /**
   * Get fixture lineups
   */
  async getFixtureLineups(
    params: FixtureLineupsParams,
  ): Promise<ApiFootballResponse<FixtureLineup>> {
    const query = buildQueryString(params);
    return this.request<FixtureLineup>(`${ENDPOINTS.FIXTURES_LINEUPS}${query}`);
  }

  /**
   * Get player statistics for a fixture
   */
  async getFixturePlayers(
    params: FixturePlayersParams,
  ): Promise<ApiFootballResponse<FixturePlayerStats>> {
    const query = buildQueryString(params);
    return this.request<FixturePlayerStats>(
      `${ENDPOINTS.FIXTURES_PLAYERS}${query}`,
    );
  }

  // ============================================================================
  // Players Endpoints
  // ============================================================================

  /**
   * Get players
   */
  async getPlayers(
    params: PlayersParams,
  ): Promise<ApiFootballResponse<PlayerResponse>> {
    const query = buildQueryString(params);
    return this.request<PlayerResponse>(`${ENDPOINTS.PLAYERS}${query}`);
  }

  /**
   * Get available player seasons
   */
  async getPlayersSeasons(
    params?: PlayersSeasonParams,
  ): Promise<ApiFootballResponse<number>> {
    const query = params ? buildQueryString(params) : "";
    return this.request<number>(`${ENDPOINTS.PLAYERS_SEASONS}${query}`);
  }

  /**
   * Get team squads or player's teams
   */
  async getSquads(
    params: SquadsParams,
  ): Promise<ApiFootballResponse<SquadResponse>> {
    const query = buildQueryString(params);
    return this.request<SquadResponse>(`${ENDPOINTS.PLAYERS_SQUADS}${query}`);
  }

  /**
   * Get top scorers for a league/season
   */
  async getTopScorers(
    params: TopScorersParams,
  ): Promise<ApiFootballResponse<PlayerResponse>> {
    const query = buildQueryString(params);
    return this.request<PlayerResponse>(
      `${ENDPOINTS.PLAYERS_TOP_SCORERS}${query}`,
    );
  }

  /**
   * Get top assists for a league/season
   */
  async getTopAssists(
    params: TopAssistsParams,
  ): Promise<ApiFootballResponse<PlayerResponse>> {
    const query = buildQueryString(params);
    return this.request<PlayerResponse>(
      `${ENDPOINTS.PLAYERS_TOP_ASSISTS}${query}`,
    );
  }

  /**
   * Get top cards (most carded players) for a league/season
   */
  async getTopCards(
    params: TopCardsParams,
  ): Promise<ApiFootballResponse<PlayerResponse>> {
    const query = buildQueryString(params);
    return this.request<PlayerResponse>(
      `${ENDPOINTS.PLAYERS_TOP_CARDS}${query}`,
    );
  }

  // ============================================================================
  // Transfers Endpoints
  // ============================================================================

  /**
   * Get player transfers
   */
  async getTransfers(
    params: TransfersParams,
  ): Promise<ApiFootballResponse<TransferResponse>> {
    const query = buildQueryString(params);
    return this.request<TransferResponse>(`${ENDPOINTS.TRANSFERS}${query}`);
  }

  // ============================================================================
  // Trophies Endpoints
  // ============================================================================

  /**
   * Get trophies for a player or coach
   */
  async getTrophies(
    params: TrophiesParams,
  ): Promise<ApiFootballResponse<Trophy>> {
    const query = buildQueryString(params);
    return this.request<Trophy>(`${ENDPOINTS.TROPHIES}${query}`);
  }

  // ============================================================================
  // Sidelined Endpoints
  // ============================================================================

  /**
   * Get sidelined players (injured/suspended)
   */
  async getSidelined(
    params: SidelinedParams,
  ): Promise<ApiFootballResponse<Sidelined>> {
    const query = buildQueryString(params);
    return this.request<Sidelined>(`${ENDPOINTS.SIDELINED}${query}`);
  }

  // ============================================================================
  // Coachs Endpoints
  // ============================================================================

  /**
   * Get coach information
   */
  async getCoachs(params: CoachsParams): Promise<ApiFootballResponse<Coach>> {
    const query = buildQueryString(params);
    return this.request<Coach>(`${ENDPOINTS.COACHS}${query}`);
  }

  // ============================================================================
  // Injuries Endpoints
  // ============================================================================

  /**
   * Get injuries
   */
  async getInjuries(
    params: InjuriesParams,
  ): Promise<ApiFootballResponse<Injury>> {
    const query = buildQueryString(params);
    return this.request<Injury>(`${ENDPOINTS.INJURIES}${query}`);
  }
}

/**
 * Factory function to create an ApiFootballClient instance
 */
export const createApiFootballClient = (
  networkClient: NetworkClient,
  config: ApiFootballConfig,
): ApiFootballClient => {
  return new ApiFootballClient(networkClient, config);
};
