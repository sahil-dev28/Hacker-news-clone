let BASE_URL = "https://hn.algolia.com/api/v1";

export const fetchNews = async ({
  sortBy,
  page,
  hitsPerPage,
  numericFilters,
  query,
}) => {
  const endPoint = sortBy === "date" ? "search_by_date" : "search";
  let url = `${BASE_URL}/${endPoint}?tags=story&page=${page}&hitsPerPage=${hitsPerPage}`;
  if (query) {
    url += `&query=${query}`;
  }

  if (numericFilters) {
    url += `&numericFilters=${numericFilters}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error("An error occurred. Could not fetch data.");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }
  return response.json();
};

export const searchNews = async (query, page, hitsPerPage) => {
  const response = await fetch(
    `${BASE_URL}/search?&query=${query}&tags=story&page=${page}&hitsPerPage=${hitsPerPage}`
  );
  if (!response.ok) throw new Error("Failed to search news");
  return response.json();
};
