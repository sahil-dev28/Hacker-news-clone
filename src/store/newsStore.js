import { create } from "zustand";

const useNewsStore = create((set) => ({
  sortBy: "popular",
  query: "",
  page: 0,
  hitsPerPage: 15,
  sortFor: "all",
  numericFilters: "",

  resetState: () => {
    const initialState = {
      sortBy: "popular",
      query: "",
      page: 0,
      hitsPerPage: 15,
      sortFor: "all",
      numericFilters: "",
    };

    set({ ...initialState });
  },

  resetNumericFilters: () => {
    set((state) => {
      return {
        ...state,
        numericFilters: "",
        sortFor: "all",
        page: 0,
      };
    });
  },

  setSortBy: (sortBy) => {
    set((state) => {
      return {
        ...state,
        sortBy,
        page: 0,
      };
    });
  },

  setSearchQuery: (newQuery) => {
    set((state) => {
      return {
        ...state,
        query: newQuery,
        page: 0,
      };
    });
  },

  setPage: (page) => {
    set((state) => {
      return {
        ...state,
        page,
      };
    });
  },

  setHitsPerPage: (hits) => {
    set((state) => {
      return {
        ...state,
        hitsPerPage: hits,
        page: 0,
      };
    });
  },

  setSortFor: (sortFor) => {
    set((state) => {
      return {
        ...state,
        sortFor,
        page: 0,
      };
    });
  },

  setCreatedAtGreaterThanTimeStamp: (timestamp, sortFor) => {
    set((state) => {
      return {
        ...state,
        numericFilters: `created_at_i>${timestamp}`,
        sortFor,
        page: 0,
      };
    });
  },

  setCreatedDateRange: (startDate, endDate) => {
    set((state) => {
      return {
        ...state,
        numericFilters: `created_at_i>=${startDate},created_at_i<=${endDate}`,
        sortFor: null,
        page: 0,
      };
    });
  },
}));

export default useNewsStore;
