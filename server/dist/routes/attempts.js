"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const Attempt_js_1 = require("../models/Attempt.js");
const router = (0, express_1.Router)();
const createAttemptSchema = zod_1.z.object({
    learnerId: zod_1.z.string().trim().min(2, "Learner ID is required").max(40),
    waterUsedLiters: zod_1.z.number().min(0).max(100),
    waterSavedLiters: zod_1.z.number().min(0).max(100),
    score: zod_1.z.number().int().min(0),
    totalQuestions: zod_1.z.number().int().min(1),
    answers: zod_1.z
        .array(zod_1.z.object({
        questionId: zod_1.z.number().int(),
        selectedIndex: zod_1.z.number().int().min(0),
        isCorrect: zod_1.z.boolean(),
    }))
        .min(1),
});
router.post("/", async (req, res) => {
    const parsed = createAttemptSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({
            error: "Invalid submission data",
            details: parsed.error.flatten().fieldErrors,
        });
        return;
    }
    try {
        const attempt = await Attempt_js_1.Attempt.create(parsed.data);
        res.status(201).json(attempt);
    }
    catch (err) {
        console.error("Error saving attempt:", err);
        res.status(500).json({ error: "Failed to save attempt" });
    }
});
router.get("/", async (_req, res) => {
    try {
        const attempts = await Attempt_js_1.Attempt.find().sort({ createdAt: -1 }).lean();
        const totalSubmissions = attempts.length;
        const averageScore = totalSubmissions > 0
            ? Number((attempts.reduce((sum, attempt) => sum + attempt.score, 0) /
                totalSubmissions).toFixed(2))
            : 0;
        const totalWaterSaved = Number(attempts
            .reduce((sum, attempt) => sum + attempt.waterSavedLiters, 0)
            .toFixed(1));
        res.json({
            summary: {
                totalSubmissions,
                averageScore,
                totalWaterSaved,
            },
            attempts,
        });
    }
    catch (err) {
        console.error("Error fetching attempts:", err);
        res.status(500).json({ error: "Failed to fetch attempts" });
    }
});
exports.default = router;
