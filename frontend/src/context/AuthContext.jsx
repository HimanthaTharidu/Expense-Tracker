import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const storedToken = localStorage.getItem("token");

    if (!storedToken || storedToken === "undefined" || storedToken === "null") {
      localStorage.removeItem("token");
      setToken(null);
      setLoading(false);
      return () => {
        active = false;
      };
    }

    api
      .get("/auth/me")
      .then((res) => {
        if (active && localStorage.getItem("token") === storedToken) {
          setUser(res.data);
        }
      })
      .catch(() => {
        if (active && localStorage.getItem("token") === storedToken) {
          localStorage.removeItem("token");
          setUser(null);
          setToken(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = (userData, jwtToken) => {
    localStorage.setItem("token", jwtToken);
    setToken(jwtToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
