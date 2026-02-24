import React from 'react'

export default function LoginForm({login, message, error, handleChange, sendForm }) {
  return (
    <div>
       <div>
        {message&&(<h1>{message}</h1>)}
        {error&&(<h1>{error}</h1>)}
<form onSubmit={sendForm}>
  {message && <div className="alert alert-success">{message}</div>}
  {error && <div className="alert alert-danger">{error}</div>}

  <div className="mb-3">
    <label className="form-label">Username</label>
    <input
      type="username"
      name="username"
      value={login.username}
      onChange={handleChange}
      className="form-control"
      placeholder="Enter username"
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label">Password</label>
    <input
      type="password"
      name="password"
      value={login.password}
      onChange={handleChange}
      className="form-control"
      placeholder="Enter password"
      required
    />
  </div>

  <div className="d-grid">
    <button type="submit" className="btn btn-dark rounded-3">
      Login
    </button>
  </div>
</form>
      
    </div>
    </div>
  )
}
