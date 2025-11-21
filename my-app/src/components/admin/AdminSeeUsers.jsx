import React, { useState } from 'react';
import AdminSeeUsersEdit from './AdminSeeUsersEdit';

export default function AdminSeeUsers({ data, setData }) {
  const [select, setSelected] = useState(null);

  const handleSave = (updatedProfile) => {
    setData((prevData) =>
      prevData.map((user) =>
        user.id === updatedProfile.id ? { ...user, ...updatedProfile } : user
      )
    );
    setSelected(null);
  };

  return (
    <div>
      {data.map((d, index) => (
        <div key={index}>
          {d.username} {d.role}
          <button onClick={() => setSelected(d)}>Update</button>
        </div>
      ))}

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
