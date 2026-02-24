import React from 'react';
import BaseUrl from '../../api/BaseUrl';
import EditProfile from '../../hook/EditProfile';
import UseEffectHook from '../../hook/UseEffectHook';

export default function ProfileEdit({ item, onClose, onSave, setProfile }) {
  const { editProfile, msg, error, handleChange, onEditProfile } = EditProfile(
    BaseUrl,
    item,
    onClose,
    onSave,
    setProfile
  );

  const [gender] = UseEffectHook(`${BaseUrl}/gender`);
  const [city] = UseEffectHook(`${BaseUrl}/city`);

  if (!gender.length || !city.length) return <p>Loading...</p>;

  return (
    <div className="container p-4">
      <h3 className="mb-4">Edit Profile</h3>

      {msg && <div className="alert alert-success">{msg}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={onEditProfile} className="row g-3">
        {/* First Name */}
        <div className="col-md-6">
          <label htmlFor="first_name" className="form-label">
            First Name
          </label>
          <input
            id="first_name"
            type="text"
            name="first_name"
            value={editProfile.first_name}
            onChange={handleChange}
            className="form-control"
            placeholder="First Name"
            required
          />
        </div>

        {/* Last Name */}
        <div className="col-md-6">
          <label htmlFor="last_name" className="form-label">
            Last Name
          </label>
          <input
            id="last_name"
            type="text"
            name="last_name"
            value={editProfile.last_name}
            onChange={handleChange}
            className="form-control"
            placeholder="Last Name"
            required
          />
        </div>

        {/* Address */}
        <div className="col-12">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            id="address"
            type="text"
            name="address"
            value={editProfile.address}
            onChange={handleChange}
            className="form-control"
            placeholder="Address"
            required
          />
        </div>

        {/* City */}
        <div className="col-md-6">
          <label htmlFor="city_id" className="form-label">
            City
          </label>
          <select
            id="city_id"
            name="city_id"
            value={editProfile.city_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select City</option>
            {city.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div className="col-md-6">
          <label htmlFor="gender_id" className="form-label">
            Gender
          </label>
          <select
            id="gender_id"
            name="gender_id"
            value={editProfile.gender_id}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select Gender</option>
            {gender.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="col-12 d-flex justify-content-center gap-3 mt-3">
          <button type="submit" className="btn btn-primary px-4 rounded-pill">
            💾 Save Changes
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary px-4 rounded-pill"
            onClick={onClose}
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}