import { useWorldCupData } from './hooks/useWorldCupData'
import { MatchCard } from './components/MatchCard'
import { GroupStandings } from './components/GroupStandings'
import { TopScorers } from './components/TopScorers'
import { KnockoutBracket } from './components/KnockoutBracket'
import { MatchTimeline } from './components/MatchTimeline'
import { NewsFeed } from './components/NewsFeed'
import './App.css'

function App() {
  const { data, loading, error, refresh } = useWorldCupData()

  return (
    <div className="app">

      {/* decorative shapes */}
      <div className="memphis-circle mc-1" />
      <div className="memphis-triangle mt-1" />
      <div className="memphis-squiggle ms-1" />
      <div className="memphis-dots md-1" />
      <div className="memphis-circle mc-2" />
      <div className="memphis-triangle mt-2" />

      <header className="app-header">
        <div className="header__brand">
          <h1 className="header__title">⚽ 2026 世界杯</h1>
          <span className="header__sub">美加墨 · 数据可视化</span>
        </div>
        <div className="header__controls">
          {data && (
            <span className="header__time">
              🕐 更新于 {new Date(data.updatedAt).toLocaleTimeString('zh-CN')}
            </span>
          )}
          <button
            className="btn btn--refresh"
            onClick={refresh}
            disabled={loading}
          >
            {loading ? '⏳ 加载中...' : '🔄 刷新数据'}
          </button>
        </div>
      </header>

      {error && (
        <div className="banner banner--error">
          <span>⚠️ {error}</span>
          <button className="btn btn--sm" onClick={refresh}>重试</button>
        </div>
      )}

      {!data && !loading && !error && (
        <div className="banner banner--welcome">
          <span>🎉 点击「刷新数据」加载世界杯最新信息</span>
        </div>
      )}

      {loading && !data && (
        <div className="loading-screen">
          <div className="loading__ball" />
          <p>⚡ 加载世界杯数据...</p>
        </div>
      )}

      {data && (
        <>
          {/* 1. 赛事概览 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">📊</span>
              赛事概览
              <span className="section__line" />
            </h2>
            <div className="overview-grid">
              <div className="stat-card card">
                <div className="card__shape card__shape--tl" />
                <div className="stat-card__value">{data.matches.length}</div>
                <div className="stat-card__label">总场次</div>
              </div>
              <div className="stat-card card">
                <div className="card__shape card__shape--tl" />
                <div className="stat-card__value stat-card__value--live">{data.matches.filter(m => m.status === 'live').length}</div>
                <div className="stat-card__label">进行中</div>
              </div>
              <div className="stat-card card">
                <div className="card__shape card__shape--tl" />
                <div className="stat-card__value stat-card__value--done">{data.matches.filter(m => m.status === 'finished').length}</div>
                <div className="stat-card__label">已结束</div>
              </div>
              <div className="stat-card card">
                <div className="card__shape card__shape--tl" />
                <div className="stat-card__value stat-card__value--gold">{data.topScorers[0]?.goals ?? 0}</div>
                <div className="stat-card__label">射手王进球</div>
              </div>
              <div className="stat-card card stat-card--wide">
                <MatchTimeline matches={data.matches} />
              </div>
            </div>
          </section>

          {/* 2. 赛程 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">⚽</span>
              赛程
              <span className="section__line" />
            </h2>
            <div className="matches-grid">
              {data.matches.map(m => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </section>

          {/* 3. 积分榜 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">📋</span>
              小组积分榜
              <span className="section__line" />
            </h2>
            <GroupStandings standings={data.standings} />
          </section>

          {/* 4. 射手榜 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">🎯</span>
              射手榜
              <span className="section__line" />
            </h2>
            <TopScorers scorers={data.topScorers} />
          </section>

          {/* 5. 晋级路线 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">🏅</span>
              晋级路线
              <span className="section__line" />
            </h2>
            <KnockoutBracket knockout={data.knockout} />
          </section>

          {/* 6. 资讯 */}
          <section className="section">
            <h2 className="section__title">
              <span className="section__icon">📰</span>
              资讯
              <span className="section__line" />
            </h2>
            <NewsFeed news={data.news} />
          </section>
        </>
      )}
    </div>
  )
}

export default App
