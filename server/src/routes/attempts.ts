import { Router, Request, Response } from "express";
import { z } from "zod";
import { Attempt } from "../models/Attempt.js";

const router = Router();

const createAttemptSchema = z.object({
  learnerId: z.string().trim().min(2, "Learner ID is required").max(40),
  waterUsedLiters: z.number().min(0).max(100),
  waterSavedLiters: z.number().min(0).max(100),
  score: z.number().int().min(0),
  totalQuestions: z.number().int().min(1),
  answers: z
    .array(
      z.object({
        questionId: z.number().int(),
        selectedIndex: z.number().int().min(0),
        isCorrect: z.boolean(),
      })
    )
    .min(1),
});

router.post("/", async (req: Request, res: Response) => {
  const parsed = createAttemptSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid submission data",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const attempt = await Attempt.create(parsed.data);
    res.status(201).json(attempt);
  } catch (err) {
    console.error("Error saving attempt:", err);
    res.status(500).json({ error: "Failed to save attempt" });
  }
});

router.get("/", async (_req: Request, res: Response) => {
  try {
    const attempts = await Attempt.find().sort({ createdAt: -1 }).lean();

    const totalSubmissions = attempts.length;
    const averageScore =
      totalSubmissions > 0
        ? Number(
            (
              attempts.reduce((sum, attempt) => sum + attempt.score, 0) /
              totalSubmissions
            ).toFixed(2)
          )
        : 0;
    const totalWaterSaved = Number(
      attempts
        .reduce((sum, attempt) => sum + attempt.waterSavedLiters, 0)
        .toFixed(1)
    );

    res.json({
      summary: {
        totalSubmissions,
        averageScore,
        totalWaterSaved,
      },
      attempts,
    });
  } catch (err) {
    console.error("Error fetching attempts:", err);
    res.status(500).json({ error: "Failed to fetch attempts" });
  }
});

export default router;
