import { Router } from "express";
const router = Router();
router.post("/analyze", (req, res) => {
  const text = String(req.body.text || "");
  const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
  res.json({ success: true, data: { riskScore: hasEmail ? 78 : 42, summary: hasEmail ? "Email exposure detected" : "No direct identifiers detected", recommendations: ["Review public profiles", "Enable breach alerts"] } });
});
export default router;
