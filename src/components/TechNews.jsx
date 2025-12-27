import React, { useEffect, useState } from 'react';

const tagColors = {
  AI: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30',
  Hardware: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  Startup: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  Mobile: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30',
};

function TechNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTechNews = async () => {
      try {
        const response = await fetch('https://dev.to/api/articles?per_page=5&top=7');
        const data = await response.json();
        setArticles(data);
        setLoading(false);
      } catch (error) {
        console.error('News fetch failed:', error);
        setLoading(false);
      }
    };

    fetchTechNews();
    // Optional: Refresh every 30 minutes
    const interval = setInterval(fetchTechNews, 1800000);
    return () => clearInterval(interval);
  }, []);

  // Map tags to colors
  const getTagColor = (tag) => {
    const normalized = tag.toLowerCase();
    if (normalized.includes('ai') || normalized.includes('machine')) return tagColors.AI;
    if (normalized.includes('hardware') || normalized.includes('gpu')) return tagColors.Hardware;
    if (normalized.includes('startup')) return tagColors.Startup;
    if (normalized.includes('mobile') || normalized.includes('ios') || normalized.includes('android')) return tagColors.Mobile;
    return 'text-gray-500 bg-gray-100 dark:bg-gray-800';
  };

  return (
    <div className="bg-card-light dark:bg-card-dark rounded-DEFAULT shadow-md flex-grow flex flex-col border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <span className="material-icons-round text-primary">rss_feed</span>
          Tech News
        </h2>
        <a href="https://dev.to" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-primary transition">
          View All
        </a>
      </div>

      <div className="overflow-y-auto flex-grow custom-scrollbar">
        {loading ? (
          <div className="p-5 text-center text-gray-400">
            <p>Loading news...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="p-5 text-center text-gray-400">
            <p>No articles found</p>
          </div>
        ) : (
          articles.map((article, index) => (
            <a
              key={index}
              className="block p-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition border-b border-gray-100 dark:border-gray-700/50 group"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex gap-3 mb-2 flex-wrap">
                {article.tag_list.slice(0, 2).map((tag, i) => (
                  <span
                    key={i}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getTagColor(tag)}`}
                  >
                    {tag}
                  </span>
                ))}
                <span className="text-[10px] text-gray-400">{article.reading_time_minutes} min read</span>
              </div>
              <h3 className="font-semibold text-sm mb-1 leading-snug group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                By {article.user.name}
              </p>
            </a>
          ))
        )}
      </div>
    </div>
  );
}

export default TechNews;