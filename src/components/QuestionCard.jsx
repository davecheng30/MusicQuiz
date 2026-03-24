import StaffQuestion from './StaffQuestion'
import './QuestionCard.css'

export default function QuestionCard({ question, selectedAnswer, revealed, onSelect }) {
  const { question: text, options, answer, explanation } = question

  if (question.type === 'staff-click') {
    return (
      <div className="question-card">
        <p className="question-text">{text}</p>
        <StaffQuestion
          question={question}
          selectedAnswer={selectedAnswer}
          revealed={revealed}
          onSelect={onSelect}
        />
        {revealed && explanation && (
          <div className={`explanation ${selectedAnswer === answer ? 'explanation-correct' : 'explanation-incorrect'}`}>
            <strong>{selectedAnswer === answer ? 'Correct!' : 'Incorrect.'}</strong>{' '}
            {explanation}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="question-card">
      <p className="question-text">{text}</p>

      <ul className="options-list">
        {options.map((option) => {
          const isSelected = selectedAnswer === option
          const isCorrect = option === answer

          let state = 'idle'
          if (revealed) {
            if (isCorrect) state = 'correct'
            else if (isSelected) state = 'incorrect'
            else state = 'dimmed'
          } else if (isSelected) {
            state = 'selected'
          }

          return (
            <li key={option}>
              <button
                className={`option-btn option-${state}`}
                onClick={() => onSelect(option)}
                disabled={revealed}
              >
                <span className="option-indicator">
                  {revealed && isCorrect && '✓'}
                  {revealed && isSelected && !isCorrect && '✗'}
                  {(!revealed || (!isCorrect && !isSelected)) && ''}
                </span>
                <span className="option-text">{option}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {revealed && explanation && (
        <div className={`explanation ${selectedAnswer === answer ? 'explanation-correct' : 'explanation-incorrect'}`}>
          <strong>{selectedAnswer === answer ? 'Correct!' : 'Incorrect.'}</strong>{' '}
          {explanation}
        </div>
      )}
    </div>
  )
}
