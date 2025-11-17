import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  async function signup(userName) {
    try {
      const response = await fetch(API + "/signup", {
        method: "POST",
        header: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: userName,
        }),
      });
      const result = await response.json();
      console.log("result", result, "result.token", result.token);
      return result.token;
    } catch (e) {
      console.error("oh no ;(");
    }
  }

  async function auth(token) {
    console.log(`Bearer ${token}`);
    try {
      const response = await fetch(API + "/authenticate", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();
      console.log("auth result", result);
      return result;
    } catch (e) {
      console.error(e);
    }
  }

  async function authorize(userName) {
    let sign = await signup(userName);
    console.log("sign", sign);
    setToken(sign);
    setLocation("TABLET");
  }

  async function authenticate() {
    if (!token) {
      throw new Error("Token not existing");
    }
    try {
      await auth(token);
      setLocation("TUNNEL");
    } catch (e) {
      console.error(e);
    }
  }

  const value = { location, authorize, authenticate };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
