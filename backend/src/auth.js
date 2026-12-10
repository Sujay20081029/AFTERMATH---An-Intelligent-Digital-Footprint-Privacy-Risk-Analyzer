export const authService = {
  login(email, password) {
    if (!email || !password) throw new Error("Email and password are required");
    return { token: "demo-token", user: { id: "1", name: "Alex Morgan", email } };
  }
};
