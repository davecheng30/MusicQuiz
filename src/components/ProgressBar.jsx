import './ProgressBar.css'

export default function ProgressBar({ current, total, answered }) {
  const pct = Math.round((current / total) * 100)

  return (
    <div className="progress-wrap" role="progressbar" aria-valuenow={current} aria-valuemax={total}>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
