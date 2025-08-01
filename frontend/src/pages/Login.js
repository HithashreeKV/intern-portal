import React from "react";

const Login = ({ onLogin }) => {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100">
      <h1 className="mb-4">Intern Portal</h1>
      <button className="btn btn-primary px-4 py-2" onClick={onLogin}>
        Login
      </button>
    </div>
  );
};

export default Login;
