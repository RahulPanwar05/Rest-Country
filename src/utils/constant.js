export const API_BASE = "https://restcountries.com/v3.1"

export const API_URLS = {
  allCountries: `${API_BASE}/all?fields=name,capital,region,flags,population`,
  byRegion: (region) => `${API_BASE}/region/${region}`,
  byName: (name) => `${API_BASE}/name/${name}`,
  byCodes: (codes) => `${API_BASE}/alpha?codes=${codes}`,
};
