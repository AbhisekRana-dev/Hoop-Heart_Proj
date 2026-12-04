import React, { createContext, useEffect, useState } from "react";

export const Auth = createContext();

const AuthContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);

        if (parsedUser && Object.keys(parsedUser).length > 0) {
          setUser(parsedUser);
        }
      } catch (error) {
        console.log(error);
        sessionStorage.removeItem("user");
      }
    }

    setLoading(false);
  }, []);

  const login = (data) => {
    setUser(data);
    sessionStorage.setItem("user", JSON.stringify(data));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
    localStorage.removeItem("user");
  };

  return (
    <Auth.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </Auth.Provider>
  );
};

export default AuthContext;
