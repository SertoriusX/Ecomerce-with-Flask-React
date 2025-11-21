import React from "react";
import ProfileForm from "../components/profile/ProfileForm";
import ProfileInfo from "../components/profile/ProfileInfo";
import ProfileHook from "../hook/ProfileHook";
import BaseUrl from "../api/BaseUrl";

export default function Profile() {
  const { profileForm, msg, error, handleChange, onSendProfile, profile ,setProfile} =
    ProfileHook(`${BaseUrl}/profile`);

  return (
    <div>
      {profile ? (
        <ProfileInfo profile={profile} setProfile={setProfile} />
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
  );
}
