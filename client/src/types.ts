export interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface AttemptPayload {
  learnerId: string;
  waterUsedLiters: number;
  waterSavedLiters: number;
  score: number;
  totalQuestions: number;
  answers: AnswerRecord[];
}

export interface AttemptRecord extends AttemptPayload {
  _id: string;
  createdAt: string;
}

export interface FacilitatorResponse {
  summary: {
    totalSubmissions: number;
    averageScore: number;
    totalWaterSaved: number;
  };
  attempts: AttemptRecord[];
}
