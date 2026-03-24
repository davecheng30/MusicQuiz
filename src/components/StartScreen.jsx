import { useState } from 'react'
import { LEVELS, getQuestionsByLevel } from '../data/questions'
import './StartScreen.css'

export default function StartScreen({ onStart }) {
  const [level, setLevel] = useState('all')
  const [count, setCount] = useState(10)

  const available = getQuestionsByLevel(level).length
  const maxCount = Math.min(available, 34)
  const safeCount = Math.min(count, available)

  function handleStart() {
    if (available === 0) return
    onStart(level, safeCount)
  }

  return (
    <div className="start-card">
      <div className="start-header">
        <div className="piano-icon" aria-hidden="true">♪</div>
        <h1>MMTA SAT Practice Quiz</h1>
        <p className="subtitle">
          Michigan Music Teachers Association<br />
          Student Achievement Test — Written Theory
        </p>
      </div>

      <div className="start-body">
        <div className="field-group">
          <label htmlFor="level-select">Level</label>
          <select
            id="level-select"
            value={level}
            onChange={(e) => {
              setLevel(e.target.value)
              setCount(Math.min(count, getQuestionsByLevel(e.target.value).length || 1))
            }}
          >
            {LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
                {l.id !== 'all' ? ` (${getQuestionsByLevel(l.id).length} questions)` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="count-select">
            Number of questions
            <span className="available-count">({available} available)</span>
          </label>
          <input
            id="count-select"
            type="range"
            min={1}
            max={maxCount}
            value={safeCount}
            onChange={(e) => setCount(Number(e.target.value))}
            disabled={available === 0}
          />
          <div className="count-display">{safeCount}</div>
        </div>

        {available === 0 && (
          <p className="warn">No questions available for this level yet.</p>
        )}

        <button
          className="btn-start"
          onClick={handleStart}
          disabled={available === 0}
        >
          Start Quiz
        </button>
      </div>

      <div className="start-footer">
        <p>Topics covered: Written Theory · Technique &amp; Terms · Aural Awareness · Music History</p>
      </div>
    </div>
  )
}
