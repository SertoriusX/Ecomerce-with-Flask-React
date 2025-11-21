import { useState, useEffect, useContext } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";

const EditProfile = (url, item, onClose, onSave, setProfile) => {
  const { token } = useContext(UserContext);
  const [editProfile, setEditProfile] = useState({
    first_name: item.first_name || "",
    last_name: item.last_name || "",
    city_id: item.city_id || "",
    address: item.address || "",
    gender_id: item.gender_id || "",
  });
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditProfile({ ...editProfile, [name]: value });
    setMsg(null);
    setError(null);
  };
  useEffect(() => {
    setEditProfile({
      first_name: item.first_name || "",
      last_name: item.last_name || "",
      city_id: item.city_id || "",
      address: item.address || "",
      gender_id: item.gender_id || "",
    });
  }, [item]);

  const onEditProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${url}/profile/${item.id}`, editProfile, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      onSave(res.data);
      onClose();
      setMsg(res.data.msg);
           setProfile(res.data.profile)

    } catch (err) {
      setError(err.response?.data?.msg);
      console.error(err);
    }
  };
  return { editProfile, msg, error, handleChange, onEditProfile };
};

export default EditProfile;
