import React from "react";
import AdminEditProfile from "../../hook/AdminEditProfile";
import BaseUrl from "../../api/BaseUrl";

export default function AdminSeeUsersEdit({ item, onClose, onSave,setData }) {
  const { editRole, handleChange, onChangeRole, error, loading } = AdminEditProfile(
    BaseUrl,
    item,
    onClose,
    onSave,
    setData
  );

  return (
    <div>
      <h1>Edit User Role</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={onChangeRole}>
        <label htmlFor="role">Role:</label>
        <select
          name="role"
          id="role"
          value={editRole.role}
          onChange={handleChange}
          required
          disabled={loading}
        >
          <option value="">Select role</option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
          <option value="user">User</option>
          {/* Add more roles as needed */}
        </select>

        <div style={{ marginTop: "1rem" }}>
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{ marginLeft: "1rem" }}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
