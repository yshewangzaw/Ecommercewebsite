import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  function login(email, password) {
    if (email === "test@gmail.com" && password === "123456") {
      const loggedUser = {
        name: "Test User",
        email,
      };

      setUser(loggedUser);

      localStorage.setItem("user", JSON.stringify(loggedUser));

      return true;
    }

    return false;
  }

  function logout() {
    setUser(null);

    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
