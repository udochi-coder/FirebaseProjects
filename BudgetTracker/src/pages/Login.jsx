import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const isValidEmail = (email) => {
  return /^[^\s@]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
};




export default function Login( {onSwitch}) {
    const [email, setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState("");
    const[loading,setLoading] = useState(false);

const handleLogin = async (event) => {
  event.preventDefault();

  if (!isValidEmail(email)) {
    setError("Please enter a valid email address.");
    return;
  }

  setError("");
  setLoading(true);

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    setError(friendlyError(err.code));
  } finally {
    setLoading(false);
  }
};  
    return (
        <div className="auth-root">
            <div className="auth-card">
                <div className="auth-logo">
                    <span>BUDGET TRACKER</span>
                </div>
                <div className="auth-sub">SIGN IN TO YOUR ACCOUNT</div>

            <form onSubmit={handleLogin}>
                {error && <div className="auth-error">{error}</div>}
                <label className="auth-label">EMAIL</label>
                <input 
                className="auth-input"
                type="email"
                placeholder="Enter your email here"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
                />
                <label className="auth-label">PASSWORD</label>
                <input
                className="auth-input"
                type="password"
                placeholder="*****"
                value={password}
                onChange={event => setPassword(event.target.value)}
                required
                />
                <button className="auth-btn" type="submit" disabled={loading}>
                    {loading ? "SIGNING IN...." : "SIGN IN ->"}
                  </button>
 </form>
 <div className="auth-divider"/>
 <div className="auth-switch">
    Don't have an account? {" "}
    <button onClick={onSwitch}>Create an Account</button>
 </div>
            </div>
        </div>
    );
}
function friendlyError(code){
    switch (code) {
        case "auth/user-not-found":
            case"auth/invalid-credential":
            return "Invalid email or password.";
            case"auth/wrong-password":
            return"Incorrect password. try again.";
            case"auth/invalid-email":
            return "Please enter a valid email address";
            case"auth/too-many-requests":
            return "Too many attempts.Please try again later";
            default:
                return"Something went wrong.Please try again later";
    }
}

