import './Results.css'

function ScoreRing({ score, total }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  let ringColor = '#c0392b'
  if (pct >= 80) ringColor = '#2d8a4e'
  else if (pct >= 60) ringColor = '#c9a84c'

  return (
    <div className="score-ring-wrap">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="10" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <div className="score-ring-label">
        <span className="score-num">{score}</span>
        <span className="score-denom">/ {total}</span>
        <span className="score-pct">{pct}%</span>
      </div>
    </div>
  )
}

function gradeLabel(pct) {
  if (pct >= 90) return { text: 'Excellent!', cls: 'grade-excellent' }
  if (pct >= 75) return { text: 'Good work!', cls: 'grade-good' }
  if (pct >= 60) return { text: 'Keep practicing!', cls: 'grade-ok' }
  return { text: 'More study needed', cls: 'grade-low' }
}

export default function Results({ questions, answers, onRestart }) {
  const correct = questions.filter((q) => answers[q.id] === q.answer).length
  const total = questions.length
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0
  const grade = gradeLabel(pct)

  // Group by category for summary
  const categories = {}
  questions.forEach((q) => {
    if (!categories[q.category]) categories[q.category] = { correct: 0, total: 0 }
    categories[q.category].total++
    if (answers[q.id] === q.answer) categories[q.category].correct++
  })

  return (
    <div className="results-card">
      <div className="results-header">
        <h2>Quiz Complete!</h2>
        <ScoreRing score={correct} total={total} />
        <p className={`grade-label ${grade.cls}`}>{grade.text}</p>
      </div>

      {Object.keys(categories).length > 1 && (
        <div className="category-summary">
          <h3>By Category</h3>
          <ul className="cat-list">
            {Object.entries(categories).map(([cat, { correct: c, total: t }]) => (
              <li key={cat} className="cat-row">
                <span className="cat-name">{cat}</span>
                <span className="cat-score">
                  {c}/{t}
                  <span
                    className="cat-bar-fill"
                    style={{ width: `${(c / t) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="review-section">
        <h3>Question Review</h3>
        <ol className="review-list">
          {questions.map((q, i) => {
            const selected = answers[q.id]
            const isCorrect = selected === q.answer
            return (
              <li key={q.id} className={`review-item ${isCorrect ? 'review-correct' : 'review-incorrect'}`}>
                <div className="review-item-header">
                  <span className="review-num">{i + 1}</span>
                  <span className={`review-status ${isCorrect ? 'status-correct' : 'status-incorrect'}`}>
                    {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                  <span className="review-cat">{q.category}</span>
                </div>
                <p className="review-question">{q.question}</p>
                {!isCorrect && (
                  <div className="review-answers">
                    <span className="review-wrong">Your answer: {selected ?? 'No answer'}</span>
                    <span className="review-right">Correct: {q.answer}</span>
                  </div>
                )}
                {q.explanation && (
                  <p className="review-explanation">{q.explanation}</p>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <div className="results-footer">
        <button className="btn-restart" onClick={onRestart}>
          ← New Quiz
        </button>
      </div>
    </div>
  )
}
