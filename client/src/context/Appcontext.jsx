import { createContext } from "react";
import { useContext, useState } from "react";
import api from "../config/api";

import { toast } from "react-hot-toast";
const Appcontext = createContext();
const geterrorMsg = (err, fallback) => {
  return err?.response?.data?.error || fallback;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const authAction = async (requestFn, successMsg, errorFallback) => {
    try {
      const { data } = await requestFn();
      setUser(data.user);
      if (successMsg) {
        toast.success(successMsg);
        return true;
      }
    } catch (error) {
      toast.error(geterrorMsg(error, errorFallback));
      return false;
    }
  };

  const login = (email, password) => {
    return authAction(
      () => api.post("/api/auth/login", { email, password }),
      "Logged in successfully",
      "Login failed",
    );
  };

  const register = async (name, email, password) => {
    return authAction(
      () => api.post("/api/auth/register", { name, email, password }),
      "Registered successfully",
      "Some error occurred while registering",
    );
  };

  const logout = async () => {
    try {
      api.post("/api/auth/logout");
      setUser(null);
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(geterrorMsg(error, "Logout failed"));
    }
  };

  const isLoggedIn = { user, setUser, login, register, logout };

  return (
    <Appcontext.Provider value={{ isLoggedIn }}>{children}</Appcontext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(Appcontext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

export default Appcontext;
