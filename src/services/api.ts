import axios from 'axios'
import type { WorldCupData, Match, Standing, Scorer, NewsItem } from '../types'

const API_KEY = '870ee935aaba71c0173b53b7e248b37c'
const BASE = '/api/worldcup'

const api = axios.create({ timeout: 10000 })

function toStatus(matchStatus: string | number, matchDes: string): Match['status'] {
    if (matchDes === '完赛' || matchStatus === 3 || matchStatus === '3') return 'finished'
    if (matchDes === '进行中' || matchDes === '直播中') return 'live'
    return 'scheduled'
}

export async function fetchWorldCupData(): Promise<WorldCupData> {
    const now = new Date().toISOString()

    if (!API_KEY) {
        return getMockData(now)
    }

    try {
        const [scheduleRes, rankRes, newsRes] = await Promise.all([
            api.get(`${BASE}/schedule`, { params: { key: API_KEY } }),
            api.get(`${BASE}/rank`, { params: { key: API_KEY } }),
            api.get(`${BASE}/news`, { params: { key: API_KEY } })
        ])

        const scheduleData = scheduleRes.data?.result || {}
        const rankData = rankRes.data?.result || {}
        const newsData = newsRes.data?.result || {}

        const matches: Match[] = (scheduleData.data || [])
            .flatMap((day: any) => day.schedule_list || [])
            .map((m: any, i: number) => ({
                id: i + 1,
                homeTeam: {
                    id: Number(m.host_team_id) || i * 2 + 1,
                    name: m.host_team_name || '',
                    flag: m.host_team_logo_url || '',
                    group: m.group_name || ''
                },
                awayTeam: {
                    id: Number(m.guest_team_id) || i * 2 + 2,
                    name: m.guest_team_name || '',
                    flag: m.guest_team_logo_url || '',
                    group: m.group_name || ''
                },
                homeScore: m.host_team_score != null && m.host_team_score !== '' && m.host_team_score !== '-' ? Number(m.host_team_score) : null,
                awayScore: m.guest_team_score != null && m.guest_team_score !== '' && m.guest_team_score !== '-' ? Number(m.guest_team_score) : null,
                date: m.date_time || '',
                status: toStatus(m.match_status, m.match_des),
                stage: m.match_type_name || m.match_type_des || '小组赛'
            }))

        const standings: Standing[] = (rankData.data || [])
            .flatMap((g: any) => g.team_rank || [])
            .map((s: any) => ({
                team: {
                    id: Number(s.id) || 0,
                    name: s.team_name || '',
                    flag: s.team_logo || '',
                    group: s.team_group || ''
                },
                played: Number(s.win || 0) + Number(s.lose || 0) + Number(s.draw || 0),
                won: Number(s.win || 0),
                drawn: Number(s.draw || 0),
                lost: Number(s.lose || 0),
                goalsFor: Number(s.goal || 0),
                goalsAgainst: Number(s.miss_goal || 0),
                goalDiff: Number(s.goal || 0) - Number(s.miss_goal || 0),
                points: Number(s.score || 0)
            }))

        const news: NewsItem[] = (newsData.data || []).map((n: any, i: number) => ({
            id: n.id || i + 1,
            title: n.title || '',
            summary: n.title || '',
            source: n.news_source || '聚合数据',
            time: n.publish_time || '',
            imageUrl: n.img || '',
            url: ''
        }))

        return { matches, standings, topScorers: [], knockout: [], news, updatedAt: now }
    } catch (e) {
        console.error('API fetch failed, using mock data:', e)
        return getMockData(now)
    }
}

function getMockData(now: string): WorldCupData {
    return {
        matches: [
            { id: 1, homeTeam: { id: 1, name: '巴西', flag: '🇧🇷', group: 'A' }, awayTeam: { id: 2, name: '德国', flag: '🇩🇪', group: 'A' }, homeScore: 2, awayScore: 1, date: '2026-06-12 21:00', status: 'finished', stage: '小组赛 A组' },
            { id: 2, homeTeam: { id: 3, name: '法国', flag: '🇫🇷', group: 'B' }, awayTeam: { id: 4, name: '阿根廷', flag: '🇦🇷', group: 'B' }, homeScore: null, awayScore: null, date: '2026-06-13 21:00', status: 'live', stage: '小组赛 B组' },
            { id: 3, homeTeam: { id: 5, name: '英格兰', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'C' }, awayTeam: { id: 6, name: '西班牙', flag: '🇪🇸', group: 'C' }, homeScore: null, awayScore: null, date: '2026-06-14 21:00', status: 'scheduled', stage: '小组赛 C组' },
            { id: 4, homeTeam: { id: 7, name: '葡萄牙', flag: '🇵🇹', group: 'D' }, awayTeam: { id: 8, name: '日本', flag: '🇯🇵', group: 'D' }, homeScore: 3, awayScore: 0, date: '2026-06-11 21:00', status: 'finished', stage: '小组赛 D组' },
            { id: 5, homeTeam: { id: 1, name: '巴西', flag: '🇧🇷', group: 'A' }, awayTeam: { id: 9, name: '意大利', flag: '🇮🇹', group: 'A' }, homeScore: 1, awayScore: 1, date: '2026-06-18 21:00', status: 'finished', stage: '小组赛 A组' },
            { id: 6, homeTeam: { id: 3, name: '法国', flag: '🇫🇷', group: 'B' }, awayTeam: { id: 10, name: '荷兰', flag: '🇳🇱', group: 'B' }, homeScore: 0, awayScore: 0, date: '2026-06-13 18:00', status: 'finished', stage: '小组赛 B组' },
            { id: 7, homeTeam: { id: 2, name: '德国', flag: '🇩🇪', group: 'A' }, awayTeam: { id: 11, name: '韩国', flag: '🇰🇷', group: 'A' }, homeScore: 4, awayScore: 0, date: '2026-06-24 21:00', status: 'scheduled', stage: '小组赛 A组' },
            { id: 8, homeTeam: { id: 4, name: '阿根廷', flag: '🇦🇷', group: 'B' }, awayTeam: { id: 12, name: '乌拉圭', flag: '🇺🇾', group: 'B' }, homeScore: 2, awayScore: 0, date: '2026-06-25 21:00', status: 'scheduled', stage: '小组赛 B组' }
        ],
        standings: [
            { team: { id: 1, name: '巴西', flag: '🇧🇷', group: 'A' }, played: 2, won: 1, drawn: 1, lost: 0, goalsFor: 3, goalsAgainst: 2, goalDiff: 1, points: 4 },
            { team: { id: 9, name: '意大利', flag: '🇮🇹', group: 'A' }, played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 1, goalsAgainst: 1, goalDiff: 0, points: 1 },
            { team: { id: 2, name: '德国', flag: '🇩🇪', group: 'A' }, played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 1, goalsAgainst: 2, goalDiff: -1, points: 0 },
            { team: { id: 11, name: '韩国', flag: '🇰🇷', group: 'A' }, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0 },
            { team: { id: 4, name: '阿根廷', flag: '🇦🇷', group: 'B' }, played: 1, won: 1, drawn: 0, lost: 0, goalsFor: 2, goalsAgainst: 0, goalDiff: 2, points: 3 },
            { team: { id: 3, name: '法国', flag: '🇫🇷', group: 'B' }, played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 1 },
            { team: { id: 10, name: '荷兰', flag: '🇳🇱', group: 'B' }, played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 1 },
            { team: { id: 12, name: '乌拉圭', flag: '🇺🇾', group: 'B' }, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0 }
        ],
        topScorers: [
            { player: '姆巴佩', team: '法国', goals: 5, assists: 2, matches: 4, flag: '🇫🇷' },
            { player: '哈兰德', team: '挪威', goals: 4, assists: 1, matches: 3, flag: '🇳🇴' },
            { player: '凯恩', team: '英格兰', goals: 4, assists: 0, matches: 4, flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
            { player: '梅西', team: '阿根廷', goals: 3, assists: 3, matches: 4, flag: '🇦🇷' },
            { player: '维尼修斯', team: '巴西', goals: 3, assists: 2, matches: 4, flag: '🇧🇷' },
            { player: '穆夏拉', team: '德国', goals: 3, assists: 1, matches: 4, flag: '🇩🇪' }
        ],
        knockout: [
            {
                round: '1/8 决赛',
                matches: [
                    { id: 101, homeTeam: { id: 1, name: '巴西', flag: '🇧🇷', group: 'A' }, awayTeam: { id: 3, name: '法国', flag: '🇫🇷', group: 'B' }, homeScore: null, awayScore: null, date: '2026-06-28 21:00', status: 'scheduled', stage: '1/8 决赛' },
                    { id: 102, homeTeam: { id: 4, name: '阿根廷', flag: '🇦🇷', group: 'B' }, awayTeam: { id: 2, name: '德国', flag: '🇩🇪', group: 'A' }, homeScore: null, awayScore: null, date: '2026-06-29 21:00', status: 'scheduled', stage: '1/8 决赛' }
                ]
            },
            {
                round: '1/4 决赛',
                matches: [{ id: 201, homeTeam: { id: 5, name: '英格兰', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'C' }, awayTeam: { id: 7, name: '葡萄牙', flag: '🇵🇹', group: 'D' }, homeScore: null, awayScore: null, date: '2026-07-04 21:00', status: 'scheduled', stage: '1/4 决赛' }]
            }
        ],
        news: [
            { id: 1, title: '2026 美加墨世界杯分组抽签揭晓', summary: '48支球队分组落位，小组赛赛程正式确定，东道主美国队签运上佳。', source: 'FIFA 官方', time: '2026-06-01', url: '#', imageUrl: '' },
            { id: 2, title: '巴西队公布世界杯26人大名单', summary: '内马尔领衔，维尼修斯、罗德里戈等新星入选，阵容豪华志在夺魁。', source: '巴西足协', time: '2026-06-05', url: '#', imageUrl: '' },
            { id: 3, title: '世界杯场馆巡礼：旧金山李维斯体育场', summary: '作为本届世界杯开幕式举办地，可容纳75000人的专业足球场已准备就绪。', source: '聚合体育', time: '2026-06-08', url: '#', imageUrl: '' },
            { id: 4, title: '德国队遭遇伤病潮，多名主力恐缺席', summary: '京多安、萨内等核心球员在热身赛中受伤，德国队前景蒙上阴影。', source: '德国图片报', time: '2026-06-10', url: '#', imageUrl: '' }
        ],
        updatedAt: now
    }
}
