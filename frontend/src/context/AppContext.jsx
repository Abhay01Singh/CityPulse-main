import React from "react";
import { useState } from "react";
import { createContext } from "react";
import axios, { all } from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useContext } from "react";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const navigate = useNavigate();

  const value = { user, setUser, axios, navigate };
  useEffect(() => {
    axios
      .get("/api/auth/me")
      .then((res) => {
        if (res.data.success) setUser(res.data.user);
        else setUser(null);
      })
      .catch(() => setUser(null));
  }, []);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
export const useAppContext = () => {
  return useContext(AppContext);
};
