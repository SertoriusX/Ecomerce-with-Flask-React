import { useContext, useEffect, useState } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";

const CustomersCreateProductHook = (url) => {
  const [productForm, setProductForm] = useState({
    name: "",
    img: null,
    price: 0,
    stock: 0,
    gender_id: "",
    category_id: "",
    size_id: "",
    color_id: "",
    is_active: false,
    description: "",
    stars: 0,
  });

  const [product, setProduct] = useState([]);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);
  const { token } = useContext(UserContext);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    setProductForm((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));

    setMsg(null);
    setError(null);
  };

  useEffect(() => {
    axios
      .get(`${url}/product/customer`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProduct(res.data.product); // ← FIXED
      })
      .catch((err) => console.error(err));
  }, [token, url]);

  const onSendProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(productForm).forEach((key) => {
      if (key === "img") {
        formData.append("img", productForm.img);
      } else {
        formData.append(key, String(productForm[key]));
      }
    });

    try {
      const res = await axios.post(`${url}/product/customer`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProductForm({
        name: "",
        img: null,
        price: 0,
        stock: 0,
        gender_id: "",
        category_id: "",
        size_id: "",
        color_id: "",
        is_active: false,
        description: "",
        stars: 0,
      });

      setProduct((prev) => [...prev, res.data.product]); // ← FIXED

      setMsg("You created this product successfully!");
    } catch (err) {
      console.error(err);
      setError("You can't create this product, something went wrong.");
    }
  };

  return {
    productForm,
    setProductForm,
    handleChange,
    onSendProduct,
    msg,
    error,
    product,
    setProduct,
  };
};

export default CustomersCreateProductHook;
