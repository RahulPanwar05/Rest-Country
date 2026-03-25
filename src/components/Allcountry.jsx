import { useCallback, useMemo, useState } from "react";
import CountryCard from "./CountryCard";
import UseFetchData from "../hooks/UseFetchData";
import { API_URLS } from "../utils/constant";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function AllCountries() {
  const [url, setUrl] = useState(API_URLS.allCountries);
  const { isLoading, apiData, serverError } = UseFetchData(url);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  const filteredCountries = useMemo(() => {
    if (!apiData) return [];
    return apiData?.filter((country) =>
      country.name.common.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [apiData, searchQuery]);

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleFilter = useCallback((e) => {
    const { value: region } = e.target;
    setSelectedRegion(region);
    const newUrl =
      region === "all" ? API_URLS.allCountries : API_URLS.byRegion(region);
    setUrl(newUrl);
  }, []);

  if (isLoading) {
    return (
      <div className="grid sm:grid-cols-4 gap-10 sm:px-20 sm:py-10 px-5 py-3">
        {Array(8)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="w-full shadow-lg">
              <Skeleton height={160} />
              <div className="p-4 flex flex-col gap-2">
                <Skeleton width="70%" height={14} />
                <Skeleton height={11} />
                <Skeleton height={11} />
                <Skeleton height={11} />
              </div>
            </div>
          ))}
      </div>
    );
  }

  if (serverError) {
    return (
      <div className="h-full w-screen">
        Error in fetching data:{serverError}
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full sm:px-20 sm:py-10 px-5 py-3 dark:text-white ">
      <div className="mb-10 sticky top-30 flex justify-between gap-4 flex-col sm:flex-row ">
        <input
          type="text"
          placeholder="Search for country..."
          className="border p-3  dark:bg-gray-600 dark:border-gray-600 dark:text-white "
          onChange={handleSearch}
        />
        <select
          name="regions"
          id="region"
          value={selectedRegion}
          className="border p-3 w-48 rounded-none  dark:bg-gray-600 dark:border-gray-600 dark:text-white "
          onChange={handleFilter}
        >
          <option value="all">All</option>
          <option value="africa">Africa</option>
          <option value="asia">Asia</option>
          <option value="europe">Europe</option>
          <option value="oceania">Oceania</option>
        </select>
      </div>
      <div className="h-full  grid sm:grid-cols-4 gap-10 ">
        {filteredCountries &&
          filteredCountries.map((country) => {
            return <CountryCard key={country.name.common} country={country} />;
          })}
      </div>
    </div>
  );
}

export default AllCountries;
