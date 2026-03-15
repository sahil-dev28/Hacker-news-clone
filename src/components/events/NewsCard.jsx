export default function NewsCard({
  objectID,
  url,
  title,
  author,
  created_at,
  points,
  num_comments,
}) {
  const newsUrl = url || `https://news.ycombinator.com/item?id=${objectID}`;

  return (
    <a
      href={newsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <div
        className="p-5 rounded-xl border border-white/10 bg-white/5 
        hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20
        transition-all duration-300"
      >
        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition">
          {title}
        </h3>

        <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-400">
          <span>👤 {author}</span>

          <span>🕒 {new Date(created_at).toLocaleDateString()}</span>

          <span className="text-pink-400">🔥 {points} points</span>

          <span className="text-cyan-400">💬 {num_comments} comments</span>
        </div>
      </div>
    </a>
  );
}
