import { useState, useEffect, useContext } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const LoginGoogleHook = (url) => {
  const navigate = useNavigate();

  const { saveToken } = useContext(UserContext);
  const [msg, setMessage] = useState(null);
  const [err, setError] = useState(null);
  const handleGoogleLogin = async (credentialResponse) => {
 
    setTimeout(async()=>{
           if (!credentialResponse?.credential) {
      setMessage("Google login failed ❌");
      return;
    }

    try {
      const res = await axios.post(`${url}/auth/google`, {
        token: credentialResponse.credential,
      });
        saveToken(res.data.access_token, res.data.user.role);
      setMessage(res.data.msg || "Google login successful ✅");
      navigate("/home");
    } catch (err) {
      console.error("Google login error:", err.response?.data || err);
      setError(err.response?.data?.msg || "Google login failed ❌");
    }
    },2000)

  };
  return { handleGoogleLogin, msg, err, setMessage };
};

export default LoginGoogleHook;
