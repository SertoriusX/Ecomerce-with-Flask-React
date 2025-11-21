import React from 'react'
import { GoogleLogin } from "@react-oauth/google";

export default function LoginGoogle({handleGoogleLogin, msg, err,setMessage}) {
  return (
    <div>
        {msg}
        {err}
      <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => {
            setMessage("Google login failed ❌");
          }}
          useOneTap
        />
    </div>
  )
}
