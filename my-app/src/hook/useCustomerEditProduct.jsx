import { useState, useEffect, useContext } from "react";
import UserContext from "../context/UserContext";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";


const useCustomerEditProduct = (url) => {
  const { token } = useContext(UserContext);
  const { id } = useParams();
  const navigate=useNavigate()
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

  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${url}/product/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProductForm(res.data.product || res.data); 
        setError(null);
      } catch (err) {
        setError("Failed to load product.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, token, url]);

const handleChange = (e) => {
  const { name, value, type, checked, files } = e.target;

  setProductForm((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : type === "file" ? files[0] : value,
  }));

  setMsg(null);
  setError(null);
};
  const onSendProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(productForm).forEach((key) => {
      if (key === "img" && productForm.img instanceof File) {
        formData.append("img", productForm.img);
      } else {
        formData.append(key, String(productForm[key] ?? ""));
      }
    });

    try {
      setLoading(true);
      const res = await axios.put(`${url}/product/customer/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      navigate('/CustomerCreateProduct')
      setMsg("Product updated successfully!");
      setError(null);

    } catch (err) {
      setError("Failed to update product.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    productForm,
    setProductForm,
    handleChange,
    onSendProduct,
    msg,
    error,
    loading,
  };
};

export default useCustomerEditProduct;
