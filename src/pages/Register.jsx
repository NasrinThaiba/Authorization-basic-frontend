import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try{
    const res = await fetch("https://authorization-basic-backend.onrender.com/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    alert(data.message);

    if(res.ok){
      navigate("/login");
    }

  } catch(error) {
    alert("Something went wrong")
  }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <input type="email"  placeholder="Enter your Email" onChange={(e) => setEmail(e.target.value)}/>
      <br />
      <input type="password" placeholder="Enter your Password" onChange={(e) => setPassword(e.target.value)}/>
      <br />
      
      <p>Already have account? <a href="/login">Login</a></p>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
