export function requireAuth(req, res, next) {
  if (req.headers.authorization) return next();
  res.status(401).json({ success: false, error: "Authentication required" });
}
