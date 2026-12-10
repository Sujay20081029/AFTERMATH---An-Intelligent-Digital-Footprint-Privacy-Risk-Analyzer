import { Router } from "express";
import { Task } from "../models/Task.js";
import { validateFinding } from "../validation.js";

const router = Router();
const tasks = [
  new Task({ title: "Public email address detected", description: "Your primary email appears on 3 public directories.", source: "Data broker scan", risk: "High", exposure: 82 }),
  new Task({ title: "Social profile data exposed", description: "Contact details and location are visible in public search.", source: "Social footprint", risk: "Medium", exposure: 64 })
];

router.get("/", (req, res) => res.json({ success: true, data: tasks }));
router.post("/", (req, res) => {
  const error = validateFinding(req.body);
  if (error) return res.status(400).json({ success: false, error });
  const task = new Task(req.body);
  tasks.unshift(task);
  res.status(201).json({ success: true, data: task });
});
export default router;
