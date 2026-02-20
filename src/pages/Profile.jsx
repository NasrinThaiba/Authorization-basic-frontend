import {useState, useEffect} from "react"
import { useNavigate } from "react-router-dom"

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      console.log('origin:', location.origin);
      try {
        const token = localStorage.getItem("token")

        if(!token) {
          navigate("/login");
          return;
        }

        const res = await fetch("https://authorization-basic-backend.onrender.com/api/auth/profile", {
          method : "GET",
          headers : {
            "Content-type" : "application/json",
             Authorization : "Bearer"+ " " + token
          },
        })

        if(!res.ok){
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }

        const data = await res.json();
        setUser(data);

      } catch(error) {
        console.error("Error happened", error);
        navigate("/login")
      }
    }

    fetchProfile()
  }, [navigate])

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login")
  }

  return (
    <div className="container">
      <h2>Profile Page</h2>

      {user ? (
        <>
          <div className="profile-info">
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}

export default Profile;