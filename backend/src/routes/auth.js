import { Router } from "express";
import { authService } from "../auth.js";

const router = Router();
router.post("/login", (req, res) => {
  try { res.json({ success: true, data: authService.login(req.body.email, req.body.password) }); }
  catch (error) { res.status(400).json({ success: false, error: error.message }); }
});
export default router;
