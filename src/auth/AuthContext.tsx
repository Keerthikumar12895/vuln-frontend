import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import API from "../api/apiClient";

type AuthType = {
  accessToken: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(
    localStorage.getItem("access_token")
  );

  /* ================= LOGIN ================= */

  const login = async (email: string, password: string) => {
    const res = await API.post("/auth/login/", {
      email,
      password,
    });

    const { access, refresh } = res.data;

    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);

    setAccessToken(access);
  };

  /* ================= SIGNUP ================= */

  const signup = async (
    username: string,
    email: string,
    password: string
  ) => {
    await API.post("/auth/signup/", {
      username,
      email,
      password,
    });
  };

  /* ================= LOGOUT ================= */

  const logout = async () => {
    const refresh = localStorage.getItem("refresh_token");

    try {
      await API.post("/auth/logout/", {
        refresh,
      });
    } catch (err) {
      console.error("Logout error:", err);
    }

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    setAccessToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ accessToken, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth must be used inside AuthProvider");
  return context;
};