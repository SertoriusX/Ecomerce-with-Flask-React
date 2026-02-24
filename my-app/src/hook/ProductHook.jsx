import { useContext, useEffect, useState } from "react"
import UserContext from "../context/UserContext"
import axios from "axios"
const ProductHook = (url) => {
  const { token } = useContext(UserContext);
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(url, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [token, url]);

  return [data];
};


export default ProductHook