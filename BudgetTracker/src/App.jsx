import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./styles/index.css";
 
export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("login");
 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);
 
  if (loading) {
    return <div className="loading-screen">LOADING...</div>;
  }
 
  if (user) return <Dashboard user={user} />;
 
  return page === "login"
    ? <Login onSwitch={() => setPage("signup")} />
    : <Signup onSwitch={() => setPage("login")} />;
}
 