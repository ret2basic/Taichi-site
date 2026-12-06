import { STATS, PORTFOLIO_URL } from '@/lib/constants'

export default function StatsSection() {
  const metrics = [
    [STATS.competitions, 'Competitive audits'],
    [STATS.firstPlaceWins, 'First places'],
    [STATS.highFindings, 'High findings'],
    [STATS.mediumFindings, 'Medium findings'],
  ]
  return (
    <section id="proof" className="record-band">
      <div className="audit-width record-inner">
        <div><h2>Contest record</h2><a href={PORTFOLIO_URL} className="audit-link">Public portfolio ↗</a></div>
        <dl>{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>
  )
}
