import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Login() {
  useScrollReveal();
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignup) {
      if (signup(name, email, password)) navigate("/");
    } else {
      if (login(email, password)) navigate("/");
    }
  };

  return (
    <main className="pt-24 pb-20 min-h-screen bg-warm-gradient flex items-center justify-center">
      <div className="w-full max-w-md px-6 reveal">
        <div className="bg-card rounded-lg shadow-xl p-8">
          <h1 className="font-display text-3xl text-center text-foreground">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-muted-foreground text-center text-sm mt-2">
            {isSignup ? "Join the Velvo experience" : "Sign in to your account"}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {isSignup && (
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full mt-1 px-4 py-3 rounded-sm bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-velvo-gold/50 transition-shadow"
                />
              </div>
            )}
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full mt-1 px-4 py-3 rounded-sm bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-velvo-gold/50 transition-shadow"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full mt-1 px-4 py-3 rounded-sm bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-velvo-gold/50 transition-shadow"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all font-semibold mt-2"
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={() => setIsSignup(!isSignup)} className="text-velvo-gold hover:underline font-medium">
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>

          {!isSignup && (
            <p className="text-center text-xs text-muted-foreground mt-4">
              Admin demo: admin@velvo.com / admin123
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
