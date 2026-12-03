# TerraLearn — Water Conservation Learning Module (SDG 6)

An interactive web module that teaches children why turning off the tap while brushing matters, paired with a facilitator dashboard to track learner progress.

- **Live Demo:** `<your-render-frontend-url>`
- **API Health Check:** `<your-render-backend-url>/api/health`
  *(Hosted on Render's free tier; the first request may take ~30 seconds to wake up.)*

## What This App Does
1. **Lesson Screen:** Assigns a fictional learner code (no real student data collected) and embeds TerraLearn's *Ayo & Nini* water conservation video.
2. **Interactive Tap Activity:** Simulates a 2-minute brush (sped up to 12 seconds) at a 6 L/min flow rate. Learners toggle the tap ON/OFF and see a direct comparison of water used vs. water saved.
3. **3-Question Quiz:** Gives immediate feedback after each answer and saves the final score and water-saved total to MongoDB.
4. **Facilitator View:** Displays all saved attempts, class summary stats (total submissions, average score, total liters saved), and a search filter by learner code.

## Technologies Used
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express, TypeScript, Mongoose, Zod
- **Database:** MongoDB Atlas

Water Flow Calculation
Sample Flow Rate: 6 liters/minute (0.1 L/second).

Continuous Baseline: Leaving the tap running for a standard 2-minute brush (120s) uses 12.0 L.

Time Scaling: To keep the activity engaging for children, the 120-second brushing session is simulated over 12 real seconds (10x speed).

Water Saved: 12.0 L - Water Used, translated into approximate 250 ml drinking cups (4 cups/L).

What Works
Mobile-friendly 3-step student flow: Lesson video (with Instagram fallback link), interactive virtual tap simulation, and 3-question quiz.

Real-time water usage counter, animated tap stream, and side-by-side comparison of water used vs. water saved.

Immediate per-question quiz feedback and final score summary.

Persistent storage of fictional learner IDs, quiz scores, and water saved in MongoDB.

Facilitator dashboard with summary metrics (total submissions, average score, total water saved) and learner code search.

What Remains (Future Improvements)
Facilitator Authentication: Protect the facilitator view behind role-based login.

Audio Narration: Add optional voiceover for younger learners who are still developing reading fluency.

CSV Export: Allow facilitators to export class results for offline reporting.

AI Tools Disclosure
AI coding assistants were used to help scaffold boilerplate, refine TypeScript types, and speed up component iteration. All architecture, flow-rate logic, database integration, and testing were reviewed and verified manually.

Total Time Spent
Approximately 4 hours.