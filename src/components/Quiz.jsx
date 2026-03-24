import { useState } from 'react'
import QuestionCard from './QuestionCard'
import ProgressBar from './ProgressBar'
import './Quiz.css'

export default function Quiz({ questions, answers, onAnswer, onFinish }) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const question = questions[index]
  const selectedAnswer = answers[question.id]
  const isAnswered = selectedAnswer !== undefined

  function handleSelect(option) {
    if (isAnswered) return
    onAnswer(question.id, option)
    setRevealed(true)
  }

  function handleNext() {
    if (index < questions.length - 1) {
      setIndex(index + 1)
      setRevealed(false)
    } else {
      onFinish()
    }
  }

  const answeredCount = Object.keys(answers).length
  const isLast = index === questions.length - 1

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <div className="quiz-meta">
          <span className="category-badge">{question.category}</span>
          <span className="level-badge">Level {question.level}</span>
        </div>
        <ProgressBar current={index + 1} total={questions.length} answered={answeredCount} />
        <div className="question-counter">
          Question {index + 1} of {questions.length}
        </div>
      </div>

      <QuestionCard
        question={question}
        selectedAnswer={selectedAnswer}
        revealed={revealed}
        onSelect={handleSelect}
      />

      <div className="quiz-footer">
        {isAnswered && (
          <button className="btn-next" onClick={handleNext}>
            {isLast ? 'See Results' : 'Next Question'} →
          </button>
        )}
        {!isAnswered && (
          <p className="hint">Select an answer to continue</p>
        )}
      </div>
    </div>
  )
}
