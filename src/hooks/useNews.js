import { useQuery } from "@tanstack/react-query";
import { fetchNews } from "../api/newsApi";

import useNewsStore from "../store/newsStore";

export const useNewsData = () => {
  const { sortBy, query, page, hitsPerPage, numericFilters } = useNewsStore();

  return useQuery({
    queryKey: ["news", { sortBy, query, page, hitsPerPage, numericFilters }],
    queryFn: () =>
      fetchNews({ page, sortBy, hitsPerPage, numericFilters, query }),
    keepPreviousData: true,
  });
};
