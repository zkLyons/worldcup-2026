import type { Standing } from '../types'

function TeamFlag({ flag, name }: { flag: string; name: string }) {
  if (flag.startsWith('http')) {
    return <img className="flag flag--img" src={flag} alt={name} />
  }
  return <span className="flag">{flag}</span>
}

export function GroupStandings({ standings }: { standings: Standing[] }) {
  const groups = standings.reduce<Record<string, Standing[]>>((acc, s) => {
    ;(acc[s.team.group] ??= []).push(s)
    return acc
  }, {})

  return (
    <div className="standings">
      {Object.entries(groups).map(([group, teams]) => (
        <div key={group} className="group-card card">
          <div className="card__shape card__shape--tl" />
          <div className="card__shape card__shape--br" />
          <h3 className="group-card__title">⚡ Group {group}</h3>
          <div className="group-card__table-wrap">
            <table className="group-table">
              <thead>
                <tr>
                  <th>#</th><th>球队</th><th>赛</th><th>胜</th><th>平</th><th>负</th>
                  <th>进</th><th>失</th><th>净</th><th>积分</th>
                </tr>
              </thead>
              <tbody>
                {teams
                  .sort((a, b) => b.points - a.points || b.goalDiff - a.goalDiff)
                  .map((t, i) => (
                    <tr key={t.team.id} className={i < 2 ? 'row-qualified' : ''}>
                      <td className="col-rank">{i + 1}</td>
                      <td className="col-team">
                        <TeamFlag flag={t.team.flag} name={t.team.name} />
                        <span>{t.team.name}</span>
                        {i === 0 && <span className="badge-top">👑</span>}
                      </td>
                      <td>{t.played}</td><td>{t.won}</td><td>{t.drawn}</td><td>{t.lost}</td>
                      <td>{t.goalsFor}</td><td>{t.goalsAgainst}</td>
                      <td className={`col-gd ${t.goalDiff > 0 ? 'gd-plus' : t.goalDiff < 0 ? 'gd-minus' : ''}`}>
                        {t.goalDiff > 0 ? '+' : ''}{t.goalDiff}
                      </td>
                      <td className="col-pts">{t.points}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}
