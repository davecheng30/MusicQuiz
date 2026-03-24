import { useState } from 'react'
import StartScreen from './components/StartScreen'
import Quiz from './components/Quiz'
import Results from './components/Results'
import { getQuestionsByLevel, shuffle } from './data/questions'
import './App.css'

const SCREEN = {
  START: 'start',
  QUIZ: 'quiz',
  RESULTS: 'results',
}

export default function App() {
  const [screen, setScreen] = useState(SCREEN.START)
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [quizQuestions, setQuizQuestions] = useState([])
  // answers: { [questionId]: selectedOption }
  const [answers, setAnswers] = useState({})

  function startQuiz(levelId, questionCount) {
    const pool = getQuestionsByLevel(levelId)
    const picked = shuffle(pool).slice(0, questionCount)
    setQuizQuestions(picked)
    setAnswers({})
    setSelectedLevel(levelId)
    setScreen(SCREEN.QUIZ)
  }

  function handleAnswer(questionId, selectedOption) {
    setAnswers((prev) => ({ ...prev, [questionId]: selectedOption }))
  }

  function finishQuiz() {
    setScreen(SCREEN.RESULTS)
  }

  function restart() {
    setScreen(SCREEN.START)
    setQuizQuestions([])
    setAnswers({})
  }

  return (
    <div className="app-container">
      {screen === SCREEN.START && (
        <StartScreen onStart={startQuiz} />
      )}
      {screen === SCREEN.QUIZ && (
        <Quiz
          questions={quizQuestions}
          answers={answers}
          onAnswer={handleAnswer}
          onFinish={finishQuiz}
        />
      )}
      {screen === SCREEN.RESULTS && (
        <Results
          questions={quizQuestions}
          answers={answers}
          onRestart={restart}
        />
      )}
    </div>
  )
}
