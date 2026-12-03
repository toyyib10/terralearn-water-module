import mongoose, { Schema, Document } from "mongoose";

export interface IAnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface IAttempt extends Document {
  learnerId: string;
  waterUsedLiters: number;
  waterSavedLiters: number;
  score: number;
  totalQuestions: number;
  answers: IAnswerRecord[];
  createdAt: Date;
}

const AnswerRecordSchema = new Schema<IAnswerRecord>(
  {
    questionId: { type: Number, required: true },
    selectedIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true },
  },
  { _id: false }
);

const AttemptSchema = new Schema<IAttempt>(
  {
    learnerId: { type: String, required: true, trim: true, maxlength: 40 },
    waterUsedLiters: { type: Number, required: true, min: 0 },
    waterSavedLiters: { type: Number, required: true, min: 0 },
    score: { type: Number, required: true, min: 0 },
    totalQuestions: { type: Number, required: true, min: 1 },
    answers: { type: [AnswerRecordSchema], required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Attempt = mongoose.model<IAttempt>("Attempt", AttemptSchema);
