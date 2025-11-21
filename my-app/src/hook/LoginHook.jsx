import { useState, useEffect, useContext } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const LoginHook = (url) => {
  const navigate=useNavigate()
  const { saveToken } = useContext(UserContext);
  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogin({ ...login, [name]: value });
    setMessage(null);
    setError(null);
  };

  const sendForm = async (e) => {
    e.preventDefault();
    setTimeout(async () => {
      try {
        const res = await axios.post(`${url}/login`, login);
        setLogin({
          username: "",
          password: "",
        });
        setMessage(res.data.msg);
        saveToken(res.data.access_token, res.data.user.role);
        navigate('/home')
      } catch (err) {
        setError(err.response?.data?.msg);
        console.error(err);
      }
    }, 2000);
  };

  return { login, message, error, handleChange, sendForm };
};

export default LoginHook;
