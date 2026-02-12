import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("app_user");
    return saved ? JSON.parse(saved) : null;
  });

  const ROLES = { Viewer: 1, Editor: 2, Admin: 3 };

  useEffect(() => {
    const sync = (e) => { if (e.key === "app_user" && !e.newValue) setUser(null); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const login = (data) => {
    setUser(data);
    localStorage.setItem("app_user", JSON.stringify(data));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("app_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, ROLES }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);