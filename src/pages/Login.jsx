import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("https://authorization-basic-backend.onrender.com/api/auth/login", {
        method : "POST",
        headers : {
          "Content-type" : "application/json" 
        },
        body : JSON.stringify({email, password})
      })

      const data = await res.json();
      console.log(res,"Res")
      console.log(data, "Data")
      console.log('origin:', location.origin);
      if (res.ok){
        localStorage.setItem("token" , data.token);
        navigate('/profile')
    
      } else {
        alert (data.message)
      }
    } catch (error) {
      alert("Something went wrong")
    }
  }

  return(
    <div className="container">
        <h2>Login</h2>

        <input type="email" placeholder="Enter your Email" onChange={(e) => setEmail(e.target.value)}/>
        <br />

        <input type="password" placeholder="Enter your Password" onChange={(e) => setPassword(e.target.value)}/>
        <br />
       
        <p>New Account? <a href="/">Register</a></p>

        <button onClick={handleLogin}>Login</button>
        
     
    </div>
  )
} 

export default Login;