import useNewsStore from "../../store/newsStore.js";
import { SelectDateRange } from "../filters/select-date.jsx";
import { SearchInput } from "../filters/search-input.jsx";

export default function NewsPage() {
  const { sortBy, setSortBy } = useNewsStore();

  return (
    <header className="bg-slate-900/70 backdrop-blur border-b border-white/10 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 py-6 space-y-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            className="h-10 w-10 rounded-md"
            src="https://img.freepik.com/premium-vector/letter-circle-logo-design-hn_713501-329.jpg"
            alt="HN logo"
          />

          <h1 className="text-2xl font-bold text-white">
            Hacker <span className="text-cyan-400">News</span>
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-center text-slate-300">
          <div className="flex items-center gap-2">
            <label>Search</label>
            <select className="bg-slate-800 border border-white/10 rounded px-3 py-1">
              <option>Stories</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label>Sort by</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-800 border border-white/10 rounded px-3 py-1"
            >
              <option value="popular">Popular</option>
              <option value="date">Date</option>
            </select>
          </div>

          <SelectDateRange />
          <SearchInput />
        </div>
      </div>
    </header>
  );
}
