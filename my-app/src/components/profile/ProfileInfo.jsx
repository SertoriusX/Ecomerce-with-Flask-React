import React, { useState } from "react";
import ProfileEdit from "./ProfileEdit";

export default function ProfileInfo({ profile, setProfile }) {
  const [selected, setSelected] = useState(null);

  const handleSave = (updatedProfile) => {
    setProfile(updatedProfile);
    setSelected(null);
  };

  return (
    <div className="container">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">My Profile</h4>
            <button
              className="btn btn-dark btn-sm"
              onClick={() => setSelected(profile)}
            >
              Edit Profile
            </button>
          </div>

          <div className="row g-3">

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <small className="text-muted">First Name</small>
                <div className="fw-semibold">{profile.first_name}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <small className="text-muted">Last Name</small>
                <div className="fw-semibold">{profile.last_name}</div>
              </div>
            </div>

            <div className="col-12">
              <div className="p-3 bg-light rounded">
                <small className="text-muted">Address</small>
                <div className="fw-semibold">{profile.address}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <small className="text-muted">Gender</small>
                <div className="fw-semibold">{profile.gender_name}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 bg-light rounded">
                <small className="text-muted">City</small>
                <div className="fw-semibold">{profile.city_name}</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Edit Section */}
      {selected && (
        <div className="mt-4">
          <div className="card border-0 shadow">
            <div className="card-body">
              <ProfileEdit
                setProfile={setProfile}
                item={selected}
                onClose={() => setSelected(null)}
                onSave={handleSave}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}