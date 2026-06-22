import type { KnockoutMatch } from '../types'
import { MatchCard } from './MatchCard'

export function KnockoutBracket({ knockout }: { knockout: KnockoutMatch[] }) {
  return (
    <div className="knockout">
      {knockout.map((round, ri) => (
        <div key={round.round} className="knockout-round card">
          <div className="card__shape card__shape--tl" />
          <div className="card__shape card__shape--br" />
          <h3 className="knockout-round__title">
            <span className={`knockout-icon round-${ri}`} />
            {round.round}
          </h3>
          <div className="knockout-matches">
            {round.matches.map(m => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
