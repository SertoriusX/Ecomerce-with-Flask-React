import { useContext, useState } from "react";
import UserContext from "../context/UserContext";
import axios from "axios";

const CustomerDeleteHook = (url,setProduct) => {
  const { token } = useContext(UserContext);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);

  const onDelete = async (id) => {
    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await axios.delete(`${url}/product/customer/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuccessMsg("Product deleted successfully.");
      setLoading(false);
      setProduct((prev) => prev.filter((item) => item.id !== id));
      return res.data;
    } catch (err) {
      setError(err.response?.data?.msg || "Error deleting product");
      setLoading(false);
      throw err;
    }
  };

  return { onDelete, error, loading, successMsg };
};

export default CustomerDeleteHook;
