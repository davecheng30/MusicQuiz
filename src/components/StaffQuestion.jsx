import { useState, useRef } from 'react'
import './StaffQuestion.css'

// ── Layout constants ──────────────────────────────────────────────────────────
const SVG_W = 300
const SVG_H = 104
const SPACING = 12          // pixels between staff lines
const TOP_LINE_Y = 16       // y of Line 5 (F5)
const STAFF_LEFT = 8
const STAFF_RIGHT = 292
const CLEF_END_X = 72       // note area starts here
const NOTE_X = 190          // x position of the placeable note (center of note area)
const MIDDLE_LINE_Y = TOP_LINE_Y + 2 * SPACING  // B4 = 40

// ── Staff lines (top = line 5, bottom = line 1) ───────────────────────────────
const lineYs = Array.from({ length: 5 }, (_, i) => TOP_LINE_Y + i * SPACING)
// [16, 28, 40, 52, 64]

// ── All note positions on and around the treble clef staff ───────────────────
// Treble clef: lines = E G B D F (bottom→top), spaces = F A C E (bottom→top)
const NOTE_POSITIONS = [
  { note: 'G5', y: TOP_LINE_Y - SPACING,       label: 'G', isLine: false },
  { note: 'F5', y: TOP_LINE_Y,                  label: 'F', isLine: true  },
  { note: 'E5', y: TOP_LINE_Y + SPACING * 0.5,  label: 'E', isLine: false },
  { note: 'D5', y: TOP_LINE_Y + SPACING * 1,    label: 'D', isLine: true  },
  { note: 'C5', y: TOP_LINE_Y + SPACING * 1.5,  label: 'C', isLine: false },
  { note: 'B4', y: TOP_LINE_Y + SPACING * 2,    label: 'B', isLine: true  },
  { note: 'A4', y: TOP_LINE_Y + SPACING * 2.5,  label: 'A', isLine: false },
  { note: 'G4', y: TOP_LINE_Y + SPACING * 3,    label: 'G', isLine: true  },
  { note: 'F4', y: TOP_LINE_Y + SPACING * 3.5,  label: 'F', isLine: false },
  { note: 'E4', y: TOP_LINE_Y + SPACING * 4,    label: 'E', isLine: true  },
  { note: 'D4', y: TOP_LINE_Y + SPACING * 4.5,  label: 'D', isLine: false },
  { note: 'C4', y: TOP_LINE_Y + SPACING * 5,    label: 'C', isLine: true,  ledgerLine: true },
]

// ── Note head + stem SVG group ────────────────────────────────────────────────
function NoteHead({ x, y, fill, opacity = 1, notePos }) {
  const stemUp = y > MIDDLE_LINE_Y
  const stemX  = stemUp ? x + 5.5 : x - 5.5
  const stemEndY = stemUp ? y - 36 : y + 36

  return (
    <g opacity={opacity} style={{ pointerEvents: 'none' }}>
      {notePos?.ledgerLine && (
        <line x1={x - 13} y1={y} x2={x + 13} y2={y}
              stroke={fill} strokeWidth="1.5" />
      )}
      <ellipse cx={x} cy={y} rx={7} ry={5.2}
               transform={`rotate(-18 ${x} ${y})`}
               fill={fill} />
      <line x1={stemX} y1={y} x2={stemX} y2={stemEndY}
            stroke={fill} strokeWidth="1.5" />
    </g>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function StaffQuestion({ question, selectedAnswer, revealed, onSelect }) {
  const [hovered, setHovered] = useState(null)
  const svgRef = useRef(null)

  const correctNote = question.answer
  const hasAnswer = selectedAnswer !== undefined

  function snapToNote(clientY) {
    const rect = svgRef.current.getBoundingClientRect()
    const svgY = ((clientY - rect.top) / rect.height) * SVG_H
    return NOTE_POSITIONS.reduce((best, pos) =>
      Math.abs(pos.y - svgY) < Math.abs(best.y - svgY) ? pos : best
    )
  }

  function handleMouseMove(e) {
    if (hasAnswer) return
    const rect = svgRef.current.getBoundingClientRect()
    const svgX = ((e.clientX - rect.left) / rect.width) * SVG_W
    if (svgX < CLEF_END_X) { setHovered(null); return }
    setHovered(snapToNote(e.clientY))
  }

  function handleMouseLeave() { setHovered(null) }

  function handleClick(e) {
    if (hasAnswer) return
    const rect = svgRef.current.getBoundingClientRect()
    const svgX = ((e.clientX - rect.left) / rect.width) * SVG_W
    if (svgX < CLEF_END_X) return
    const snapped = snapToNote(e.clientY)
    onSelect(snapped.note)
  }

  // Determine render states after reveal
  const selectedPos = NOTE_POSITIONS.find(p => p.note === selectedAnswer)
  const correctPos  = NOTE_POSITIONS.find(p => p.note === correctNote)
  const isCorrect   = selectedAnswer === correctNote

  return (
    <div className="staff-question">
      <p className="staff-instructions">
        {hasAnswer
          ? (revealed ? (isCorrect ? '✓ Correct!' : `✗ The correct note is ${correctNote.replace(/\d/, '')}`) : '')
          : 'Click on the staff to place the note'}
      </p>

      <div className="staff-svg-wrap">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          width={SVG_W}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          className={`staff-svg ${!hasAnswer ? 'staff-interactive' : ''}`}
          aria-label="Musical staff"
          role="img"
        >
          {/* ── Staff lines ── */}
          {lineYs.map((y) => (
            <line key={y}
                  x1={STAFF_LEFT} y1={y} x2={STAFF_RIGHT} y2={y}
                  stroke="#1a1f3c" strokeWidth="1.2" />
          ))}

          {/* ── Treble clef ── */}
          <text
            x="6" y="79"
            fontSize="76"
            fontFamily="'Times New Roman', Georgia, serif"
            fill="#1a1f3c"
            style={{ userSelect: 'none', pointerEvents: 'none' }}
          >
            𝄞
          </text>

          {/* ── Subtle hover zone indicator lines ── */}
          {!hasAnswer && NOTE_POSITIONS.map((pos) => (
            <rect
              key={pos.note}
              x={CLEF_END_X}
              y={pos.y - SPACING / 2}
              width={STAFF_RIGHT - CLEF_END_X}
              height={SPACING}
              fill="transparent"
            />
          ))}

          {/* ── Ghost note on hover ── */}
          {!hasAnswer && hovered && (
            <NoteHead x={NOTE_X} y={hovered.y} fill="#1a1f3c" opacity={0.3} notePos={hovered} />
          )}

          {/* ── Selected / revealed notes ── */}
          {hasAnswer && selectedPos && (
            <>
              {revealed && !isCorrect && (
                // Wrong answer in red
                <NoteHead x={NOTE_X} y={selectedPos.y} fill="#c0392b" opacity={1} notePos={selectedPos} />
              )}
              {revealed && isCorrect && (
                // Correct in green
                <NoteHead x={NOTE_X} y={selectedPos.y} fill="#2d8a4e" opacity={1} notePos={selectedPos} />
              )}
              {!revealed && (
                // Not yet revealed — show neutral
                <NoteHead x={NOTE_X} y={selectedPos.y} fill="#1a1f3c" opacity={1} notePos={selectedPos} />
              )}
              {/* Show correct note in green when wrong */}
              {revealed && !isCorrect && correctPos && (
                <NoteHead x={NOTE_X + 30} y={correctPos.y} fill="#2d8a4e" opacity={1} notePos={correctPos} />
              )}
            </>
          )}

          {/* ── Note name labels after reveal ── */}
          {revealed && selectedPos && !isCorrect && correctPos && (
            <>
              <text x={NOTE_X} y={SVG_H - 2} textAnchor="middle"
                    fontSize="9" fill="#c0392b" fontFamily="Lato, sans-serif" fontWeight="700">
                Your answer
              </text>
              <text x={NOTE_X + 30} y={SVG_H - 2} textAnchor="middle"
                    fontSize="9" fill="#2d8a4e" fontFamily="Lato, sans-serif" fontWeight="700">
                Correct
              </text>
            </>
          )}
        </svg>
      </div>

      {/* ── Note position key ── */}
      {!hasAnswer && (
        <div className="note-key">
          <span>Lines (low→high): <strong>E G B D F</strong></span>
          <span>Spaces (low→high): <strong>F A C E</strong></span>
        </div>
      )}
    </div>
  )
}
