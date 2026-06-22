import type { NewsItem } from '../types'

export function NewsFeed({ news }: { news: NewsItem[] }) {
  return (
    <div className="news-feed">
      {news.map((item, i) => (
        <div key={item.id} className="news-card card">
          <div className="card__shape card__shape--tl" />
          <div className="card__shape card__shape--br" />
          <div className="news-card__index">{String(i + 1).padStart(2, '0')}</div>
          <div className="news-card__body">
            <h4 className="news-card__title">{item.title}</h4>
            <p className="news-card__summary">{item.summary}</p>
            <div className="news-card__meta">
              <span className="news-card__source">📰 {item.source}</span>
              <span className="news-card__time">🕐 {item.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
