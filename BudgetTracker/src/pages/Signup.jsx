import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

const isValidEmail = (email) => {
  return /^[^\s@]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
};

function getStrength(pw) {
    if(!pw) return {width: "0%", background: "#1c1f2a"};
    if(pw.length < 4) return {width: "25%", background: "#f87171"};
     if(pw.length < 6) return {width: "50%", background: "#fb923c" };
     if(/[A-Z]/.test(pw) && /[0-9]/.test(pw)) return {width: "100%", background: "#4ade80"}
    return {width: "75%", background: "#facc15"}
}

export default function Signup( {onSwitch}) {
    const[name,setName] = useState("");
    const [email, setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState("");
    const[loading,setLoading] = useState(false);
    const strength=getStrength(password);

const handleSignup = async (event) => {
    event.preventDefault();
    if(password.length < 6) {setError("Password must be atleast 6 characters"); return; }
     if (!isValidEmail(email)) {
  setError("Please enter a valid email address.");
  return;
}
    setError("");
    setLoading(true);
    try{
        const { user } = await createUserWithEmailAndPassword(auth,email,password);
        if(name.trim()) await updateProfile(user,{displayName: name.trim() })
        }catch (err) {
    setError(friendlyError(err.code));
    }finally {
        setLoading(false)
    }
    };
    return(
        <div className="auth-root">
            <div className="auth-card">
                <div className="auth-logo">
                    <span>BUDGET TRACKER</span>
                </div>
                <div className="auth-sub">CREATE YOUR ACCOUNT</div>

            <form onSubmit={handleSignup}>
                {error && <div className="auth-error">{error}</div>}
                <label className="auth-label">NAME</label>
                <input 
                className="auth-input"
                type="name"
                placeholder="Enter your name here"
                value={name}
                onChange={event => setName(event.target.value)}
                required
                />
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
                placeholder="Enter your password here"
                value={password}
                onChange={event => setPassword(event.target.value)}
                required
                />

                <div className="strength-bar">
                    <div className="strength-fill" style={{width: strength.width, background: strength.background}} />
                </div>
                <button className="auth-btn" type="submit" disabled={loading}>
                    {loading ? "CREATING ACCOUNT...." : "CREATE ACCOUNT ->"}
                  </button>
 </form>

 <div className="auth-divider"/>
 <div className="auth-switch">
    Already have an account? {" "}
    <button onClick={onSwitch}>Sign in</button>
 </div>
            </div>
        </div>
    );
}

    function friendlyError(code){
    switch (code) {
        case"auth/email-already-in-use":
            return "This email is already registered";
            case"auth/weak-password":
            return"Password must be atleast 6 characters";
            case"auth/invalid-email":
            return "Please enter a valid email address";
            default:
                return"Something went wrong.Please try again later";
    }


    }
