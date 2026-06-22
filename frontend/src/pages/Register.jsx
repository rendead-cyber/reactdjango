import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState(null);

  const registerUser = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("photo", photo);

    try {

      await api.post(
        "users/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      console.error(error);
      alert("Registration Failed");

    }

  };

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-body">

          <h2>Register</h2>

          <form onSubmit={registerUser}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="file"
              className="form-control mb-3"
              onChange={(e) => setPhoto(e.target.files[0])}
            />

            <button
              className="btn btn-success w-100"
            >
              Register
            </button>

          </form>

        </div>

      </div>

    </div>
  );

}

export default Register;