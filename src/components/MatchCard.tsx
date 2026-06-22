import type { Match } from '../types'

const statusLabel: Record<Match['status'], string> = {
  finished: '完赛',
  live: 'LIVE',
  scheduled: '待赛',
}

function TeamFlag({ flag, name }: { flag: string; name: string }) {
  if (flag.startsWith('http')) {
    return <img className="flag flag--img" src={flag} alt={name} />
  }
  return <span className="flag">{flag}</span>
}

export function MatchCard({ match }: { match: Match }) {
  return (
    <div className={`match-card card card--${match.status}`}>
      <div className="card__shape card__shape--tl" />
      <div className="card__shape card__shape--br" />
      <div className="match-card__stage">{match.stage}</div>
      <div className="match-card__teams">
        <div className="match-card__team">
          <TeamFlag flag={match.homeTeam.flag} name={match.homeTeam.name} />
          <span className="match-card__name">{match.homeTeam.name}</span>
        </div>
        <div className="match-card__score">
          {match.status === 'scheduled' ? (
            <span className="match-card__vs">VS</span>
          ) : (
            <span className="match-card__score-value">
              {match.homeScore}–{match.awayScore}
            </span>
          )}
        </div>
        <div className="match-card__team match-card__team--away">
          <TeamFlag flag={match.awayTeam.flag} name={match.awayTeam.name} />
          <span className="match-card__name">{match.awayTeam.name}</span>
        </div>
      </div>
      <div className="match-card__footer">
        <span className="match-card__date">{match.date}</span>
        <span className={`match-card__status status--${match.status}`}>
          {match.status === 'live' && <span className="live-dot" />}
          {statusLabel[match.status]}
        </span>
      </div>
    </div>
  )
}
