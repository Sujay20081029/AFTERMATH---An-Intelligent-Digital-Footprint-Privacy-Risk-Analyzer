export function validateFinding(body) {
  if (!body.title?.trim() || !body.description?.trim() || !body.source?.trim()) {
    return "title, description and source are required";
  }
  return null;
}
