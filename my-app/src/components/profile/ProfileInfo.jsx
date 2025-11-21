import React, { useState } from "react";
import ProfileEdit from "./ProfileEdit";

export default function ProfileInfo({ profile ,setProfile}) {
  const [selected, setSelected] = useState(null);
    const handleSave = (updatedProfile) => {
    console.log("Updated:", updatedProfile);
    setSelected(null);
  };
  return (
    <div>
      <h1>Profile</h1>
      {profile.first_name}

      {profile.last_name}
      {profile.address}
      {profile.gender_name}
      {profile.city_name}

      <button onClick={() => setSelected(profile)}>Edit</button>

      {selected ? (
        <ProfileEdit
        setProfile={setProfile}
          item={selected}
          onClose={()=>setSelected(null)}
          onSave={handleSave}
        />
      ) : null}
    </div>
  );
}
