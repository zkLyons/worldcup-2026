import ReactECharts from 'echarts-for-react'
import type { Match } from '../types'

export function MatchTimeline({ matches }: { matches: Match[] }) {
  const live = matches.filter(m => m.status === 'live')
  const finished = matches.filter(m => m.status === 'finished')
  const scheduled = matches.length - live.length - finished.length

  const option = {
    tooltip: { trigger: 'item' as const, formatter: '{b}: {c}场 ({d}%)' },
    series: [{
      type: 'pie',
      radius: ['45%', '72%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: true,
      label: {
        show: true,
        formatter: '{b}\n{c}场',
        color: '#fff',
        fontSize: 13,
        fontWeight: 'bold' as const,
      },
      emphasis: {
        label: { show: true, fontSize: 16, fontWeight: 'bold' as const },
        itemStyle: { shadowBlur: 12, shadowOffsetX: 0, shadowColor: 'rgba(0,0,0,0.4)' },
      },
      data: [
        { value: finished, name: '已结束', itemStyle: { color: '#FFD700' } },
        { value: live, name: '进行中', itemStyle: { color: '#FF1493' } },
        { value: scheduled, name: '未开始', itemStyle: { color: '#00BCD4' } },
      ],
    }],
  }

  return (
    <div className="chart-pie card">
      <div className="card__shape card__shape--tl" />
      <div className="card__shape card__shape--br" />
      <ReactECharts option={option} style={{ height: 220 }} />
    </div>
  )
}
