

import  { useState, useContext  } from "react";
import { useNavigate } from "react-router-dom";
 import {AuthContext } from "../hooks/AuthContext"

const Login = () => {

 const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "paula" && password === "1234") {
      navigate("/home");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };
/* 
   const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login("William Benavides");
    navigate("/movies");
  }; */

  return (
    <div id="login">
      <h3 className="text-center text-white pt-5">Sewing Machines</h3>

      <div className="container">
        <div
          id="login-row"
          className="row justify-content-center align-items-center"
        >
          <div id="login-column" className="col-md-6">
            <div id="login-box" className="col-md-12">
              <form id="login-form" className="form" onSubmit={handleSubmit}>
                <h3 className="text-center text-info">Login</h3>

                <div className="form-group">
                  <label className="text-info">Username:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="text-info">Password:</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="remember-me" className="text-info">
            {/*         <span>Remember me</span>
                    <span>
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                      />
                    </span> */}
                  </label>
                  <br />
                  <input
                    type="submit"
                    name="submit"
                    className="btn btn-info btn-md"
                    value="Ingresar"
                  />
                </div>

                <div id="register-link" className="text-right">
                  <a href="#" className="text-info">
                    Registrarse
                  </a>
                </div>

                <br />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
