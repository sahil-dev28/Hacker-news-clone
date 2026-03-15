import ReactPaginate from "react-paginate";
import { useNewsData } from "../../hooks/useNews";
import NewsCard from "./NewsCard";
import NewsPage from "./NewsPage";
import useNewsStore from "../../store/newsStore";
import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";

export default function NewsList() {
  const { page, setPage } = useNewsStore();
  const { data, isPending, error, isError } = useNewsData();

  const handlePageClick = ({ selected }) => {
    setPage(selected);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950">
      <NewsPage />

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-5">
        {isPending && <LoadingIndicator />}

        {isError && (
          <ErrorBlock
            title="An error occurred"
            message={error.info?.message || "Failed to fetch stories"}
          />
        )}

        {!isPending && !isError && data?.hits?.length > 0 && (
          <>
            <ul className="space-y-4">
              {data.hits.map((news) => (
                <li key={news.objectID}>
                  <NewsCard {...news} />
                </li>
              ))}
            </ul>

            <div className="flex justify-center mt-10">
              <ReactPaginate
                previousLabel={"Prev"}
                nextLabel={"Next"}
                pageCount={data?.nbPages || 0}
                onPageChange={handlePageClick}
                forcePage={page}
                containerClassName="flex gap-2 items-center"
                pageClassName="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 hover:bg-cyan-400 hover:text-black transition"
                activeClassName="bg-cyan-400 text-black"
                previousClassName="px-3 py-1 rounded-md border border-white/10 text-slate-300"
                nextClassName="px-3 py-1 rounded-md border border-white/10 text-slate-300"
                disabledClassName="opacity-50 cursor-not-allowed"
              />
            </div>
          </>
        )}

        {!isPending && !isError && !data?.hits?.length && (
          <div className="text-center py-8 text-slate-400">No news found</div>
        )}
      </div>
    </div>
  );
}
