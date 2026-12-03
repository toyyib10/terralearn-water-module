export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackIncorrect: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Why should we turn off the tap while brushing our teeth?",
    options: [
      "To make the toothpaste taste better",
      "To stop clean water from going to waste",
      "To make the sink look dry",
    ],
    correctIndex: 1,
    feedbackCorrect:
      "Spot on! Turning off the tap saves up to 12 liters of clean water every time you brush.",
    feedbackIncorrect:
      "Not quite—leaving the tap running wastes liters of clean water we don't need while scrubbing.",
  },
  {
    id: 2,
    question:
      "What happens when water is wasted during periods of water scarcity?",
    options: [
      "There is less clean water left for drinking, cooking, and farming",
      "More rain falls immediately to replace it",
      "Nothing changes for anyone",
    ],
    correctIndex: 0,
    feedbackCorrect:
      "Correct! Saving water helps make sure everyone in the community has enough.",
    feedbackIncorrect:
      "Actually, wasting water when supplies are low leaves less clean water for people, plants, and animals.",
  },
  {
    id: 3,
    question: "Which everyday action helps conserve water?",
    options: [
      "Leaving the tap running while washing hands",
      "Fixing leaking pipes and turning off taps tightly",
      "Playing with a running hose for an hour",
    ],
    correctIndex: 1,
    feedbackCorrect:
      "Great choice! Fixing leaks and turning off taps tightly saves a lot of water every day.",
    feedbackIncorrect:
      "Try to remember: keeping taps closed when not in use and fixing leaks are the best ways to save water.",
  },
];
