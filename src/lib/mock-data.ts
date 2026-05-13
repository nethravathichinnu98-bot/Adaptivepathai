export const weeklyPerf = [
  { day: "Mon", score: 62, focus: 70 },
  { day: "Tue", score: 71, focus: 68 },
  { day: "Wed", score: 65, focus: 80 },
  { day: "Thu", score: 82, focus: 75 },
  { day: "Fri", score: 78, focus: 88 },
  { day: "Sat", score: 90, focus: 92 },
  { day: "Sun", score: 88, focus: 85 },
];

export const masteryData = [
  { topic: "Algebra", mastery: 92 },
  { topic: "Geometry", mastery: 78 },
  { topic: "Calculus", mastery: 64 },
  { topic: "Physics", mastery: 71 },
  { topic: "Chemistry", mastery: 48 },
  { topic: "Biology", mastery: 83 },
];

export const adaptivePath = [
  { id: 1, title: "Wave-Particle Duality", status: "completed", mastery: 95 },
  { id: 2, title: "Schrödinger's Equation", status: "active", mastery: 62, note: "Adapting difficulty…" },
  { id: 3, title: "Quantum Tunneling", status: "upcoming", mastery: 0 },
  { id: 4, title: "Hydrogen Atom Models", status: "upcoming", mastery: 0 },
];

export const recommendations = [
  { title: "Advanced Calculus", reason: "Based on your last 3 quiz scores", level: "Intermediate", duration: "12 min" },
  { title: "Vector Fields Primer", reason: "Prerequisite for next module", level: "Beginner", duration: "8 min" },
  { title: "Neuroplasticity & Memory", reason: "Matches your interest profile", level: "Advanced", duration: "20 min" },
];

export const weakTopics = [
  { topic: "Organic Chemistry: Polymerization", severity: "high", lastScore: 42 },
  { topic: "Linear Algebra: Eigenvalues", severity: "medium", lastScore: 58 },
  { topic: "Thermodynamics: Entropy", severity: "medium", lastScore: 61 },
];

export const flashcards = [
  { front: "Define entropy", back: "A measure of disorder in a thermodynamic system." },
  { front: "First Law of Thermodynamics", back: "Energy cannot be created or destroyed, only transformed." },
  { front: "What is an eigenvalue?", back: "A scalar λ such that Av = λv for some non-zero vector v." },
  { front: "Schrödinger's cat", back: "A thought experiment illustrating quantum superposition." },
];

export const leaderboard = [
  { rank: 1, name: "Mira Chen", xp: 4820, streak: 41 },
  { rank: 2, name: "Alex Rivera", xp: 4310, streak: 14 },
  { rank: 3, name: "Tomás Silva", xp: 4105, streak: 27 },
  { rank: 4, name: "Priya Patel", xp: 3980, streak: 19 },
  { rank: 5, name: "You", xp: 3760, streak: 12 },
  { rank: 6, name: "Kenji Sato", xp: 3540, streak: 9 },
];

export const badges = [
  { name: "First Steps", desc: "Completed your onboarding", earned: true },
  { name: "Streak Igniter", desc: "7-day learning streak", earned: true },
  { name: "Quiz Master", desc: "Scored 100% on 5 quizzes", earned: true },
  { name: "Night Owl", desc: "Studied past midnight", earned: false },
  { name: "Polymath", desc: "Master 5 different subjects", earned: false },
  { name: "Centurion", desc: "100-day streak", earned: false },
];

export const sampleQuiz = {
  topic: "Quantum Mechanics",
  difficulty: "Medium",
  questions: [
    {
      q: "What does the Heisenberg Uncertainty Principle state?",
      options: [
        "Energy is always conserved",
        "Position and momentum cannot both be known exactly",
        "Light always travels at c",
        "Particles can tunnel through barriers",
      ],
      correct: 1,
      explain:
        "The principle states there's a fundamental limit to how precisely we can simultaneously know a particle's position and momentum.",
    },
    {
      q: "What is a wave function (ψ) primarily used to describe?",
      options: [
        "Classical trajectories",
        "Probability amplitude of a quantum state",
        "Magnetic field strength",
        "Thermal entropy",
      ],
      correct: 1,
      explain:
        "|ψ|² gives the probability density of finding a particle at a given position.",
    },
    {
      q: "Which experiment demonstrated wave-particle duality of electrons?",
      options: [
        "Millikan oil drop",
        "Double-slit electron experiment",
        "Cavendish experiment",
        "Stern-Gerlach",
      ],
      correct: 1,
      explain:
        "Electrons fired through a double slit produce an interference pattern — a wave behavior.",
    },
  ],
};

export const adminStudents = [
  { name: "Mira Chen", grade: "A", engagement: 94, weak: "—" },
  { name: "Alex Rivera", grade: "B+", engagement: 81, weak: "Organic Chem" },
  { name: "Tomás Silva", grade: "A-", engagement: 88, weak: "Eigenvalues" },
  { name: "Priya Patel", grade: "B", engagement: 73, weak: "Thermodynamics" },
  { name: "Kenji Sato", grade: "C+", engagement: 61, weak: "Calculus" },
];
