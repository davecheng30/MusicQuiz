// MMTA SAT Practice Questions
// Each question has: id, level, category, question, options (array), answer (correct option text), explanation

export const LEVELS = [
  { id: 'all', label: 'All Levels' },
  { id: '1', label: 'Level 1' },
  { id: '2', label: 'Level 2' },
  { id: '3', label: 'Level 3' },
  { id: '4', label: 'Level 4' },
  { id: '5', label: 'Level 5' },
  { id: '6', label: 'Level 6' },
  { id: '7', label: 'Level 7' },
  { id: '8', label: 'Level 8' },
  { id: '9', label: 'Level 9' },
  { id: '10', label: 'Level 10' },
]

export const CATEGORIES = {
  THEORY: 'Written Theory',
  AURAL: 'Aural Awareness',
  TECHNIQUE: 'Technique & Terms',
  HISTORY: 'Music History',
  SIGHT: 'Sight Reading',
}

// -----------------------------------------------------------------------
// SAMPLE QUESTIONS — replace or expand with your own content
// -----------------------------------------------------------------------
export const questions = [
  // ── Level 1 ──────────────────────────────────────────────────────────
  {
    id: 1,
    level: '1',
    category: CATEGORIES.THEORY,
    question: 'How many lines are in a musical staff?',
    options: ['3', '4', '5', '6'],
    answer: '5',
    explanation: 'A standard musical staff has 5 lines and 4 spaces.',
  },
  {
    id: 2,
    level: '1',
    category: CATEGORIES.THEORY,
    question: 'What is the name of the clef used for most piano right-hand parts?',
    options: ['Bass Clef', 'Alto Clef', 'Tenor Clef', 'Treble Clef'],
    answer: 'Treble Clef',
    explanation: 'The treble clef (G clef) is used for higher-pitched parts, including most piano right-hand music.',
  },
  {
    id: 3,
    level: '1',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "forte" (f) mean?',
    options: ['Soft', 'Very soft', 'Loud', 'Very loud'],
    answer: 'Loud',
    explanation: '"Forte" is an Italian musical term meaning loud. It is notated with the dynamic marking f.',
  },
  {
    id: 4,
    level: '1',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "piano" (p) mean?',
    options: ['Loud', 'Soft', 'Medium', 'Fast'],
    answer: 'Soft',
    explanation: '"Piano" is an Italian musical term meaning soft. It is notated with the dynamic marking p.',
  },
  {
    id: 5,
    level: '1',
    category: CATEGORIES.THEORY,
    question: 'How many beats does a quarter note receive in 4/4 time?',
    options: ['4', '2', '1', '½'],
    answer: '1',
    explanation: 'In 4/4 time, a quarter note receives 1 beat.',
  },

  // ── Level 2 ──────────────────────────────────────────────────────────
  {
    id: 6,
    level: '2',
    category: CATEGORIES.THEORY,
    question: 'How many sharps are in the key of G major?',
    options: ['0', '1', '2', '3'],
    answer: '1',
    explanation: 'G major has one sharp: F#.',
  },
  {
    id: 7,
    level: '2',
    category: CATEGORIES.THEORY,
    question: 'What note does a dotted quarter note equal?',
    options: [
      'A quarter note plus a half note',
      'A quarter note plus an eighth note',
      'Two quarter notes',
      'A quarter note plus a sixteenth note',
    ],
    answer: 'A quarter note plus an eighth note',
    explanation: 'A dot adds half the value of the original note. A dotted quarter = 1 + ½ = 1½ beats (a quarter + an eighth).',
  },
  {
    id: 8,
    level: '2',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "mezzo forte" (mf) mean?',
    options: ['Very loud', 'Medium soft', 'Medium loud', 'Very soft'],
    answer: 'Medium loud',
    explanation: '"Mezzo forte" means moderately loud — between mp and f.',
  },
  {
    id: 9,
    level: '2',
    category: CATEGORIES.THEORY,
    question: 'What is a half step also called?',
    options: ['Whole tone', 'Semitone', 'Interval', 'Tritone'],
    answer: 'Semitone',
    explanation: 'A half step is also called a semitone — the smallest interval in Western music.',
  },

  // ── Level 3 ──────────────────────────────────────────────────────────
  {
    id: 10,
    level: '3',
    category: CATEGORIES.THEORY,
    question: 'What are the notes in a C major triad?',
    options: ['C–D–E', 'C–E–G', 'C–F–G', 'C–E–A'],
    answer: 'C–E–G',
    explanation: 'A major triad is built with a root, major third, and perfect fifth. The C major triad is C–E–G.',
  },
  {
    id: 11,
    level: '3',
    category: CATEGORIES.THEORY,
    question: 'How many flats are in the key of F major?',
    options: ['0', '1', '2', '3'],
    answer: '1',
    explanation: 'F major has one flat: Bb.',
  },
  {
    id: 12,
    level: '3',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "ritardando" (rit.) indicate?',
    options: [
      'Get gradually louder',
      'Get gradually softer',
      'Gradually slow down',
      'Gradually speed up',
    ],
    answer: 'Gradually slow down',
    explanation: '"Ritardando" (abbreviated rit. or ritard.) means to gradually slow the tempo.',
  },
  {
    id: 13,
    level: '3',
    category: CATEGORIES.THEORY,
    question: 'What is the interval from C up to G?',
    options: ['A 4th', 'A 5th', 'A 6th', 'A 3rd'],
    answer: 'A 5th',
    explanation: 'Counting C(1)–D(2)–E(3)–F(4)–G(5), the interval from C up to G is a 5th (a perfect 5th).',
  },

  // ── Level 4 ──────────────────────────────────────────────────────────
  {
    id: 14,
    level: '4',
    category: CATEGORIES.THEORY,
    question: 'What is the relative minor of C major?',
    options: ['A minor', 'E minor', 'D minor', 'G minor'],
    answer: 'A minor',
    explanation: 'The relative minor is built on the 6th scale degree. The 6th degree of C major is A, so A minor is the relative minor of C major.',
  },
  {
    id: 15,
    level: '4',
    category: CATEGORIES.THEORY,
    question: 'Which scale pattern correctly describes a major scale?',
    options: [
      'W–W–H–W–W–W–H',
      'W–H–W–W–H–W–W',
      'H–W–W–W–H–W–W',
      'W–W–W–H–W–W–H',
    ],
    answer: 'W–W–H–W–W–W–H',
    explanation: 'A major scale follows the pattern: Whole–Whole–Half–Whole–Whole–Whole–Half.',
  },
  {
    id: 16,
    level: '4',
    category: CATEGORIES.HISTORY,
    question: 'During which musical period did Johann Sebastian Bach live?',
    options: ['Classical', 'Romantic', 'Baroque', 'Renaissance'],
    answer: 'Baroque',
    explanation: 'J.S. Bach (1685–1750) is one of the greatest composers of the Baroque period (roughly 1600–1750).',
  },
  {
    id: 17,
    level: '4',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "legato" mean?',
    options: [
      'Detached and separated',
      'Smoothly connected',
      'Very fast',
      'With emphasis',
    ],
    answer: 'Smoothly connected',
    explanation: '"Legato" means to play notes smoothly and connectedly, indicated by a slur marking.',
  },

  // ── Level 5 ──────────────────────────────────────────────────────────
  {
    id: 18,
    level: '5',
    category: CATEGORIES.THEORY,
    question: 'What type of triad has a minor third and a diminished fifth above the root?',
    options: ['Major triad', 'Minor triad', 'Augmented triad', 'Diminished triad'],
    answer: 'Diminished triad',
    explanation: 'A diminished triad is built with a minor third (3 half steps) and a diminished fifth (6 half steps) above the root.',
  },
  {
    id: 19,
    level: '5',
    category: CATEGORIES.THEORY,
    question: 'In the key of D major, what is the dominant chord?',
    options: ['D major', 'G major', 'A major', 'E minor'],
    answer: 'A major',
    explanation: 'The dominant chord is built on the 5th scale degree. The 5th degree of D major is A, so the dominant chord is A major.',
  },
  {
    id: 20,
    level: '5',
    category: CATEGORIES.HISTORY,
    question: 'Which composer wrote the "Moonlight Sonata"?',
    options: ['Franz Schubert', 'Wolfgang Mozart', 'Ludwig van Beethoven', 'Frédéric Chopin'],
    answer: 'Ludwig van Beethoven',
    explanation: 'The "Moonlight Sonata" (Piano Sonata No. 14 in C# minor, Op. 27, No. 2) was composed by Ludwig van Beethoven in 1801.',
  },

  // ── Level 6 ──────────────────────────────────────────────────────────
  {
    id: 21,
    level: '6',
    category: CATEGORIES.THEORY,
    question: 'What is the enharmonic equivalent of F#?',
    options: ['Gb', 'G#', 'Ab', 'E#'],
    answer: 'Gb',
    explanation: 'F# and Gb are enharmonic equivalents — they sound the same but are written differently.',
  },
  {
    id: 22,
    level: '6',
    category: CATEGORIES.THEORY,
    question: 'What interval is an octave?',
    options: ['7th', '8th', '6th', '9th'],
    answer: '8th',
    explanation: 'An octave spans 8 notes (e.g., C to the next C), making it an interval of an 8th.',
  },
  {
    id: 23,
    level: '6',
    category: CATEGORIES.HISTORY,
    question: 'Which period in music history is associated with Haydn, Mozart, and Beethoven?',
    options: ['Baroque', 'Romantic', 'Classical', 'Modern'],
    answer: 'Classical',
    explanation: 'Haydn, Mozart, and early Beethoven are central figures of the Classical period (roughly 1750–1820).',
  },

  // ── Level 7 ──────────────────────────────────────────────────────────
  {
    id: 24,
    level: '7',
    category: CATEGORIES.THEORY,
    question: 'What is the subdominant chord in the key of G major?',
    options: ['C major', 'D major', 'E minor', 'A minor'],
    answer: 'C major',
    explanation: 'The subdominant is built on the 4th scale degree. The 4th degree of G major is C, so the subdominant is C major.',
  },
  {
    id: 25,
    level: '7',
    category: CATEGORIES.THEORY,
    question: 'Which mode starts on the 2nd degree of a major scale?',
    options: ['Dorian', 'Phrygian', 'Lydian', 'Mixolydian'],
    answer: 'Dorian',
    explanation: 'The Dorian mode is built on the 2nd scale degree of a major scale (e.g., D–E–F–G–A–B–C–D in C major).',
  },
  {
    id: 26,
    level: '7',
    category: CATEGORIES.TECHNIQUE,
    question: 'What does "sforzando" (sfz) mean?',
    options: [
      'Getting gradually softer',
      'A sudden, strong accent on a note',
      'Play as fast as possible',
      'A smooth, connected phrase',
    ],
    answer: 'A sudden, strong accent on a note',
    explanation: '"Sforzando" (sfz or sf) means a sudden, forceful emphasis on a single note or chord.',
  },

  // ── Level 8 ──────────────────────────────────────────────────────────
  {
    id: 27,
    level: '8',
    category: CATEGORIES.THEORY,
    question: 'How many sharps are in the key of E major?',
    options: ['2', '3', '4', '5'],
    answer: '4',
    explanation: 'E major has 4 sharps: F#, C#, G#, D#.',
  },
  {
    id: 28,
    level: '8',
    category: CATEGORIES.THEORY,
    question: 'What is a "cadence"?',
    options: [
      'A type of ornament',
      'A harmonic progression that closes a phrase',
      'A rhythmic pattern',
      'A scale starting on a raised degree',
    ],
    answer: 'A harmonic progression that closes a phrase',
    explanation: 'A cadence is a chord progression at the end of a phrase that gives a sense of resolution or pause.',
  },
  {
    id: 29,
    level: '8',
    category: CATEGORIES.HISTORY,
    question: 'Which composer is known for his 24 Preludes and Études for piano and was strongly associated with Polish nationalism?',
    options: ['Robert Schumann', 'Franz Liszt', 'Frédéric Chopin', 'Johannes Brahms'],
    answer: 'Frédéric Chopin',
    explanation: 'Frédéric Chopin (1810–1849) is renowned for his piano miniatures, including 24 Preludes, and was deeply tied to Polish national identity.',
  },

  // ── Level 9 ──────────────────────────────────────────────────────────
  {
    id: 30,
    level: '9',
    category: CATEGORIES.THEORY,
    question: 'What type of seventh chord is built on the 7th degree of a major scale?',
    options: [
      'Major 7th',
      'Dominant 7th',
      'Half-diminished 7th',
      'Fully diminished 7th',
    ],
    answer: 'Half-diminished 7th',
    explanation: 'The chord on the 7th degree of a major scale (e.g., B–D–F–A in C major) is a half-diminished 7th chord (minor triad + minor 7th).',
  },
  {
    id: 31,
    level: '9',
    category: CATEGORIES.THEORY,
    question: 'What does "parallel major/minor" mean?',
    options: [
      'Two keys with the same key signature',
      'Two keys that share the same tonic note but have different key signatures',
      'Two keys a fifth apart',
      'Two keys whose scales are mirror images',
    ],
    answer: 'Two keys that share the same tonic note but have different key signatures',
    explanation: 'Parallel keys share the same root (tonic) but have different key signatures. For example, C major and C minor are parallel keys.',
  },

  // ── Level 10 ─────────────────────────────────────────────────────────
  {
    id: 32,
    level: '10',
    category: CATEGORIES.THEORY,
    question: 'In a perfect authentic cadence (PAC), which voices must be in the soprano and bass at the resolution?',
    options: [
      'Both must be on the 3rd scale degree',
      'Soprano and bass must both be on the tonic (1st scale degree)',
      'Bass on the leading tone, soprano on the 5th',
      'Bass on the dominant, soprano on the tonic',
    ],
    answer: 'Soprano and bass must both be on the tonic (1st scale degree)',
    explanation: 'A PAC requires a V (or V7) to I motion with the bass and soprano both ending on the tonic scale degree.',
  },
  {
    id: 33,
    level: '10',
    category: CATEGORIES.HISTORY,
    question: 'Which compositional technique, common in Baroque music, involves a short melodic subject stated in one voice and then imitated in other voices?',
    options: ['Sonata form', 'Fugue', 'Theme and variations', 'Rondo'],
    answer: 'Fugue',
    explanation: 'A fugue is a contrapuntal composition in which a subject is introduced in one voice and then imitated in successive voices.',
  },
  {
    id: 34,
    level: '10',
    category: CATEGORIES.THEORY,
    question: 'What is a "Neapolitan chord" (bII6)?',
    options: [
      'A major chord built on the flattened second scale degree, usually in first inversion',
      'A diminished chord on the seventh scale degree',
      'An augmented chord on the third scale degree',
      'A minor chord built on the fourth scale degree',
    ],
    answer: 'A major chord built on the flattened second scale degree, usually in first inversion',
    explanation: 'The Neapolitan chord (N6 or bII6) is a major triad built on the lowered 2nd scale degree, typically appearing in first inversion as a pre-dominant chord.',
  },
]

// ── Staff-click questions ─────────────────────────────────────────────────────
// type: 'staff-click' — answer is a note name like 'A4', 'B4', 'C4', etc.
// Valid note names on the treble clef staff (as defined in StaffQuestion.jsx):
//   G5, F5, E5, D5, C5, B4, A4, G4, F4, E4, D4, C4 (middle C, ledger line)
const staffQuestions = [
  {
    id: 101,
    level: '1',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note A.',
    answer: 'A4',
    explanation: 'A4 sits in the second space from the bottom of the treble clef staff (between the G and B lines).',
  },
  {
    id: 102,
    level: '1',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note E (the lowest line).',
    answer: 'E4',
    explanation: 'E4 is the note on the first (lowest) line of the treble clef staff.',
  },
  {
    id: 103,
    level: '1',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on middle C.',
    answer: 'C4',
    explanation: 'Middle C (C4) sits on the first ledger line below the treble clef staff.',
  },
  {
    id: 104,
    level: '2',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note B.',
    answer: 'B4',
    explanation: 'B4 sits on the middle (third) line of the treble clef staff.',
  },
  {
    id: 105,
    level: '2',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note G (the second line from the bottom).',
    answer: 'G4',
    explanation: 'G4 is on the second line from the bottom of the treble clef. The treble clef itself curls around this line, which is why it is also called the "G clef."',
  },
  {
    id: 106,
    level: '3',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note F at the top of the staff.',
    answer: 'F5',
    explanation: 'F5 sits on the fifth (top) line of the treble clef staff. Remember the mnemonic for lines: Every Good Boy Does Fine (E G B D F, bottom to top).',
  },
  {
    id: 107,
    level: '3',
    type: 'staff-click',
    category: CATEGORIES.THEORY,
    question: 'On the treble clef staff, click on the note D (the fourth line from the bottom).',
    answer: 'D5',
    explanation: 'D5 is on the fourth line from the bottom of the treble clef staff.',
  },
]

questions.push(...staffQuestions)

export function getQuestionsByLevel(levelId) {
  if (levelId === 'all') return questions
  return questions.filter((q) => q.level === levelId)
}

export function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
