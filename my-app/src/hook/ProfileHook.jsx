import { useContext, useState, useEffect } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";
const ProfileHook = (url) => {
  const { token } = useContext(UserContext);
  const [profileForm, setProfileForm] = useState({
    first_name: "",
    last_name: "",
    city_id: "",
    address: "",
    gender_id: "",
  });
  const [profile, setProfile] = useState(null);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileForm({ ...profileForm, [name]: value });
    setMsg(null);
    setError(null);
  };
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.profile) {
          setProfile(res.data.profile);
        }
      } catch (err) {
        setProfile(null);
      }
    };

    fetchProfile();
  }, [url, token]);
  const onSendProfile = async (e) => {
    e.preventDefault();
    setTimeout(async () => {
      try {
        const res = await axios.post(`${url}`, profileForm, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setMsg(res.data.msg);
        if (res.data.profile) {
          setProfile(res.data.profile);
        }
        setProfileForm({
          first_name: "",
          last_name: "",
          city_id: "",
          address: "",
          gender_id: "",
        });
      } catch (err) {
        setError(err.response?.data?.msg);
        console.error(err);
      }
    });
  };
  return { profileForm, msg, error, profile, handleChange, onSendProfile,setProfile };
};

export default ProfileHook;
