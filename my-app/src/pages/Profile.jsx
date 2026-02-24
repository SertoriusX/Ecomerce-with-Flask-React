import React from "react";
import ProfileForm from "../components/profile/ProfileForm";
import ProfileInfo from "../components/profile/ProfileInfo";
import ProfileHook from "../hook/ProfileHook";
import BaseUrl from "../api/BaseUrl";

export default function Profile() {
  const {
    profileForm,
    msg,
    error,
    handleChange,
    onSendProfile,
    profile,
    setProfile,
  } = ProfileHook(`${BaseUrl}/profile`);

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow border-0">
            <div className="card-body p-4">

              <h3 className="fw-bold text-center mb-4">
                My Profile
              </h3>

              {profile ? (
                <ProfileInfo
                  profile={profile}
                  setProfile={setProfile}
                />
              ) : (
                <ProfileForm
                  profileForm={profileForm}
                  msg={msg}
                  error={error}
                  handleChange={handleChange}
                  onSendProfile={onSendProfile}
                />
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}