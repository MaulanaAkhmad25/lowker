import { createContext, useState } from "react";

export const AuthContext = createContext(false);

export default function AuthContextProvider({ children }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  return (
    <AuthContext value={{ isSignedIn, setIsSignedIn }}>{children}</AuthContext>
  );
}
