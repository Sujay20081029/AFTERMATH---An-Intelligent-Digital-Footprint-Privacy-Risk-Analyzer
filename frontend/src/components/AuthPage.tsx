export function AuthPage({ onContinue }: { onContinue: () => void }) {
  return <main className="auth-page"><form className="auth-card" onSubmit={(e)=>{e.preventDefault();onContinue();}}><div className="brand-mark">A</div><h1>Welcome to AFTERMATH</h1><p>Sign in to review your digital footprint.</p><label>Email address<input type="email" required defaultValue="alex@example.com"/></label><label>Password<input type="password" required defaultValue="password"/></label><button>Continue securely</button></form></main>;
}
