import {
  cityById,
  cityForZone,
  getCities,
  isAbbreviation as isSignalAbbreviation,
  searchCities,
  type City,
} from "@glorious-works/signal-ui/zones";

export { cityById, cityForZone, searchCities, type City };

/** The curated list from @glorious-works/signal-ui, minus any zone this runtime does not know. */
export const CITIES: City[] = getCities();

/** True when the query is a zone abbreviation typed as one (including UTC): shown on the board, never accepted as city input. */
export const isAbbreviation = (query: string) => isSignalAbbreviation(query, { includeUtc: true });
