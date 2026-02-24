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
      {/* Messages */}
      {msg && <div className="alert alert-success">{msg}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onSendProfile} className="row g-3">

        {/* First Name */}
        <div className="col-md-6">
          <label className="form-label">First Name</label>
          <input
            type="text"
            name="first_name"
            value={profileForm.first_name}
            onChange={handleChange}
            placeholder="Enter first name"
            className="form-control"
            required
          />
        </div>

        {/* Last Name */}
        <div className="col-md-6">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            name="last_name"
            value={profileForm.last_name}
            onChange={handleChange}
            placeholder="Enter last name"
            className="form-control"
            required
          />
        </div>

        {/* Address */}
        <div className="col-12">
          <label className="form-label">Address</label>
          <input
            type="text"
            name="address"
            value={profileForm.address}
            onChange={handleChange}
            placeholder="Enter address"
            className="form-control"
            required
          />
        </div>

        {/* City */}
        <div className="col-md-6">
          <label className="form-label">City</label>
          <select
            name="city_id"
            value={profileForm.city_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select city</option>
            {city?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div className="col-md-6">
          <label className="form-label">Gender</label>
          <select
            name="gender_id"
            value={profileForm.gender_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select gender</option>
            {gender?.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <div className="col-12 mt-3">
          <button type="submit" className="btn btn-dark w-100 py-2">
            Create Profile
          </button>
        </div>

      </form>
    </div>
  );
}