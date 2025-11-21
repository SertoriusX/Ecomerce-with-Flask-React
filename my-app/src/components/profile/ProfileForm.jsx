import React from "react";
import UseEffectHook from "../../hook/UseEffectHook";
import BaseUrl from "../../api/BaseUrl";

export default function ProfileForm({
  profileForm,
  msg,
  error,
  handleChange,
  onSendProfile,
}) {
  const [gender] = UseEffectHook(`${BaseUrl}/gender`);
  const [city] = UseEffectHook(`${BaseUrl}/city`);
  return (
    <div>
      {msg}
      {error}
      <form action="" onSubmit={onSendProfile}>
        <input
          type="text"
          name="first_name"
          value={profileForm.first_name}
          onChange={handleChange}
          placeholder="First name"
        />
        <input
          type="text"
          name="last_name"
          value={profileForm.last_name}
          onChange={handleChange}
          placeholder="Last name"
        />
        <input
          type="text"
          name="address"
          value={profileForm.address}
          onChange={handleChange}
          placeholder="address"
        />
        <select
          name="city_id"
          value={profileForm.city_id}
          onChange={handleChange}
        >
          <option value="">Select city</option>
          {city.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          name="gender_id"
          value={profileForm.gender_id}
          onChange={handleChange}
        >
          <option value="">Select gender</option>
          {gender.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <button>CreateProfile</button>
      </form>
    </div>
  );
}
