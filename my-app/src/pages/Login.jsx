import React from "react";
import LoginHook from "../hook/LoginHook";
import BaseUrl from "../api/BaseUrl";
import LoginForm from "../components/Login/LoginForm";
import LoginGoogle from "../components/Login/LoginGoogle";
import LoginGoogleHook from "../hook/LoginGoogleHook";

export default function Login() {
  const { login, message, error, handleChange, sendForm } = LoginHook(BaseUrl);
  const { handleGoogleLogin, msg, err, setMessage } = LoginGoogleHook(BaseUrl);
  return (
    <div>
      <LoginForm
        login={login}
        message={message}
        error={error}
        handleChange={handleChange}
        sendForm={sendForm}
      />
      <LoginGoogle
        handleGoogleLogin={handleGoogleLogin}
        msg={msg}
        err={err}
        setMessage={setMessage}
      />
    </div>
  );
}
