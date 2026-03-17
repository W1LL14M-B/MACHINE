import { createContext, useState } from "react";

export const AuthContext = createContext({
  auth: {
    logged: false,
    username: null
  },
  login: (username) => {},
  logout: () => {}
});




export const AuthProvider = ({ children }) => {

  const [auth, setAuth] = useState({
    logged: false,
    username: null
  });

  const login = (username) => {
    setAuth({
      logged: true,
      username: username
    });
  };

  const logout = () => {
    setAuth({
      logged: false,
      username: null
    });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};