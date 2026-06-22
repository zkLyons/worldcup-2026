import ReactECharts from 'echarts-for-react'
import type { Scorer } from '../types'

export function TopScorers({ scorers }: { scorers: Scorer[] }) {
  const colors = ['#FF1493', '#FFD700', '#00BCD4', '#FF5722', '#8BC34A', '#9C27B0']

  const option = {
    tooltip: {
      trigger: 'axis' as const,
      axisPointer: { type: 'shadow' as const },
      formatter: (params: any[]) => {
        const s = params[0]
        const scorer = scorers.find(x => `${x.player} (${x.team})` === s.name)
        return `<strong>${s.name}</strong><br/>⚽ 进球: ${s.value}<br/>🎯 助攻: ${scorer?.assists ?? 0}<br/>📊 出场: ${scorer?.matches ?? 0}场`
      },
    },
    grid: { left: 10, right: 60, bottom: 20, top: 10, containLabel: true },
    xAxis: {
      type: 'value' as const,
      max: Math.max(...scorers.map(s => s.goals)) + 2,
      splitLine: { lineStyle: { color: '#ffffff20', type: 'dashed' as const } },
      axisLabel: { color: '#fff', fontWeight: 'bold' as const },
    },
    yAxis: {
      type: 'category' as const,
      data: scorers.map(s => `${s.player} (${s.team})`).reverse(),
      axisLabel: { color: '#fff', fontSize: 12, fontWeight: 'bold' as const },
    },
    series: [{
      type: 'bar',
      data: scorers.map((s, i) => ({
        value: s.goals,
        itemStyle: {
          color: colors[i % colors.length],
          borderRadius: [0, 8, 8, 0],
          shadowBlur: 6,
          shadowColor: `${colors[i % colors.length]}60`,
        },
      })).reverse(),
      barWidth: 28,
      label: {
        show: true,
        position: 'right',
        formatter: (p: { value: number }) => `${'⚽'.repeat(Math.min(p.value, 5))} ${p.value}`,
        color: '#fff',
        fontWeight: 'bold' as const,
      },
    }],
  }

  return (
    <div className="top-scorers card">
      <div className="card__shape card__shape--tl" />
      <div className="card__shape card__shape--br" />
      <ReactECharts option={option} style={{ height: 340 }} />
    </div>
  )
}
