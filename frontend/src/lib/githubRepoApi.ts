export async function fetchPublicProfile(username: string) {
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
  if (!response.ok) throw new Error("Profile could not be found");
  return response.json();
}
