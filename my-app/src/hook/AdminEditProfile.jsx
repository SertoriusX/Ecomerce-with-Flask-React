import { useContext, useEffect, useState } from "react";
import axios from "axios";
import UserContext from "../context/UserContext";

const AdminEditProfile = (url, item, onClose, onSave, setData) => {
  const { token } = useContext(UserContext);

  const [editRole, setEditRole] = useState({
    role: item.role || "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEditRole({
      role: item.role || "",
    });
    setError(null);
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditRole({ ...editRole, [name]: value });
    setError(null);
  };

  const onChangeRole = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await axios.put(
        `${url}/admin/users/${item.id}/role`,
        { role: editRole.role },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData((prev) =>
        prev.map(user => (user.id === res.data.user.id ? res.data.user : user))
      );

      onSave(res.data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to update role");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { editRole, handleChange, onChangeRole, error, loading };
};

export default AdminEditProfile;
