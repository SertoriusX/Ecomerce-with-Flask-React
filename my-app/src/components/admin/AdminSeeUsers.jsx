import React, { useState } from "react";
import AdminSeeUsersEdit from "./AdminSeeUsersEdit";

export default function AdminSeeUsers({ data = [], setData }) {
  const [select, setSelected] = useState(null);

  const handleSave = (updatedProfile) => {
    setData((prevData) =>
      prevData.map((user) =>
        user.id === updatedProfile.id
          ? { ...user, ...updatedProfile }
          : user
      )
    );
    setSelected(null);
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-4">
          <h3 className="mb-4 text-center">Users Management</h3>

          {data.length === 0 ? (
            <div className="alert alert-info text-center">
              No users found.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Username</th>
                    <th>Role</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((user) => (
                    <tr key={user.id}>
                      <td>{user.username}</td>
                      <td>
                        <span className="badge bg-secondary">
                          {user.role}
                        </span>
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => setSelected(user)}
                        >
                          Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {select && (
        <AdminSeeUsersEdit
          item={select}
          onClose={() => setSelected(null)}
          onSave={handleSave}
          setData={setData}
        />
      )}
    </div>
  );
}