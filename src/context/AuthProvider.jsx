import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { useEffect } from "react";

const initialUserState = JSON.parse(localStorage.getItem("user")) || null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(initialUserState);

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
