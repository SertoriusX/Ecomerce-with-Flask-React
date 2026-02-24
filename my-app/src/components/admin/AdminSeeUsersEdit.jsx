import React from "react";
import AdminEditProfile from "../../hook/AdminEditProfile";
import BaseUrl from "../../api/BaseUrl";

export default function AdminSeeUsersEdit({
  item,
  onClose,
  onSave,
  setData,
}) {
  const {
    editRole,
    handleChange,
    onChangeRole,
    error,
    loading,
  } = AdminEditProfile(BaseUrl, item, onClose, onSave, setData);

  return (
   <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4 shadow-lg">
          <div className="modal-header">
            <h5 className="modal-title">Edit Role - {item.username}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={loading}
            ></button>
          </div>

          <div className="modal-body">
            {error && (
              <div className="alert alert-danger text-center">{error}</div>
            )}

            <form onSubmit={onChangeRole}>
              <div className="mb-3">
                <label className="form-label">Role</label>
                <select
                  name="role"
                  value={editRole.role}
                  onChange={handleChange}
                  className="form-select"
                  required
                  disabled={loading}
                >
                  <option value="">Select role</option>
                  <option value="admin">Admin</option>
                  <option value="customer">Customer</option>
                  <option value="user">User</option>
                </select>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-dark" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}