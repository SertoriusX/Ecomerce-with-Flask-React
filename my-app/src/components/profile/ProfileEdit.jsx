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
    <div>
      {msg && <p className="text-success">{msg}</p>}
      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={onEditProfile}>
        <input
          type="text"
          name="first_name"
          value={editProfile.first_name}
          onChange={handleChange}
          placeholder="First name"
          required
        />
        <input
          type="text"
          name="last_name"
          value={editProfile.last_name}
          onChange={handleChange}
          placeholder="Last name"
          required
        />
        <input
          type="text"
          name="address"
          value={editProfile.address}
          onChange={handleChange}
          placeholder="Address"
          required
        />
        <select
          name="city_id"
          value={editProfile.city_id}
          onChange={handleChange}
          required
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
          value={editProfile.gender_id}
          onChange={handleChange}
          required
        >
          <option value="">Select gender</option>
          {gender.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <div className="d-flex justify-content-center gap-3 mt-4">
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
