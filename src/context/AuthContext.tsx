import React, { createContext, useContext, useState, useCallback } from "react";
import { toast } from "sonner";

interface User {
  email: string;
  name: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user store
const mockUsers: { email: string; password: string; name: string; role: "user" | "admin" }[] = [
  { email: "admin@velvo.com", password: "admin123", name: "Velvo Admin", role: "admin" },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string) => {
    const found = mockUsers.find((u) => u.email === email && u.password === password);
    if (found) {
      setUser({ email: found.email, name: found.name, role: found.role });
      toast.success(`Welcome back, ${found.name}`);
      return true;
    }
    toast.error("Invalid credentials");
    return false;
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    if (mockUsers.find((u) => u.email === email)) {
      toast.error("Email already registered");
      return false;
    }
    const newUser = { email, password, name, role: "user" as const };
    mockUsers.push(newUser);
    setUser({ email, name, role: "user" });
    toast.success("Account created successfully!");
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    toast.success("Logged out");
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
