export interface Team {
  id: number
  name: string
  flag: string
  group: string
}

export interface Match {
  id: number
  homeTeam: Team
  awayTeam: Team
  homeScore: number | null
  awayScore: number | null
  date: string
  status: 'scheduled' | 'live' | 'finished'
  stage: string
}

export interface Standing {
  team: Team
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDiff: number
  points: number
}

export interface Scorer {
  player: string
  team: string
  goals: number
  assists: number
  matches: number
  flag?: string
}

export interface KnockoutMatch {
  round: string
  matches: Match[]
}

export interface NewsItem {
  id: number
  title: string
  summary: string
  source: string
  time: string
  imageUrl?: string
  url: string
}

export interface WorldCupData {
  matches: Match[]
  standings: Standing[]
  topScorers: Scorer[]
  knockout: KnockoutMatch[]
  news: NewsItem[]
  updatedAt: string
}
