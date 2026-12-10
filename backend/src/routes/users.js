import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/me", requireAuth, (req, res) => res.json({ success: true, data: { id: "1", name: "Alex Morgan", email: "alex@example.com" } }));
export default router;
