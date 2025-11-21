import axios from "axios";
import { useState, useEffect } from "react";
const RegisterHook = (url) => {
  const [register, setRegister] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegister({ ...register, [name]: value });
    setMessage(null);
    setError(null);
  };

  const sendForm = async (e) => {
    e.preventDefault();
    if (register.confirmPassword !== register.password) {
      setError("Your password dosnt match");
    }
    setTimeout(async () => {
      try {
        const res=await axios.post(`${url}/register`, register);
        setRegister({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        setMessage(res.data.msg);
      } catch (err) {
        setError(err.response?.data?.msg );
        console.error(err);
      }
    }, 2000);
  };

  return { register, message, error, handleChange, sendForm };
};

export default RegisterHook;
