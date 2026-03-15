import { useState, useEffect, useMemo } from "react";

import useNewsStore from "../../store/newsStore";
import debounceFn from "../../utils/debounce";

export function SearchInput() {
  const { query, setSearchQuery } = useNewsStore();

  const [searchQuery, setQuery] = useState(query);

  const debouncedQuery = useMemo(
    () => debounceFn(setSearchQuery, 1000),
    [setSearchQuery]
  );

  useEffect(() => {
    debouncedQuery(searchQuery);

    return () => {
      debouncedQuery.cancel();
    };
  }, [debouncedQuery, searchQuery]);

  return (
    <input
      className="bg-slate-800 px-3 py-2 rounded-lg border-"
      type="text"
      placeholder="search news..."
      value={searchQuery}
      onChange={(e) => setQuery(e.target.value)}
      //className="flex-grow px-3 py-2 border rounded"
    />
  );
}
