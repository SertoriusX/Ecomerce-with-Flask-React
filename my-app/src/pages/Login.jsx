import React from "react";
import LoginHook from "../hook/LoginHook";
import BaseUrl from "../api/BaseUrl";
import LoginForm from "../components/Login/LoginForm";
import LoginGoogle from "../components/Login/LoginGoogle";
import LoginGoogleHook from "../hook/LoginGoogleHook";

export default function Login() {
  const { login, message, error, handleChange, sendForm } =
    LoginHook(BaseUrl);

  const { handleGoogleLogin, msg, err, setMessage } =
    LoginGoogleHook(BaseUrl);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Login</h3>

              {/* Normal Login Form */}
              <LoginForm
                login={login}
                message={message}
                error={error}
                handleChange={handleChange}
                sendForm={sendForm}
              />

              <hr className="my-4" />

              {/* Google Login */}
              <LoginGoogle
                handleGoogleLogin={handleGoogleLogin}
                msg={msg}
                err={err}
                setMessage={setMessage}
              />

              <p className="text-center mt-3">
                Don’t have an account?{" "}
                <a href="/register" className="text-decoration-none">
                  Register
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}