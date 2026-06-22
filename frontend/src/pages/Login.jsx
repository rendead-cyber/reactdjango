import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {

    e.preventDefault();

    try {

      const response = await api.post(
        "login/",
        {
          username,
          password,
        }
      );

      console.log(response.data);

      alert("Login Successful");

      navigate("/");

    } catch (error) {

      console.error(error);

      alert("Invalid Username or Password");

    }

  };

  return (

    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-body">

          <h2>Login</h2>

          <form onSubmit={loginUser}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
            >
              Login
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Login;