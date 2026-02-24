import React from "react";
import RegisterHook from "../hook/RegisterHook";
import BaseUrl from "../api/BaseUrl";

export default function Register() {
  const { register, message, error, handleChange, sendForm } =
    RegisterHook(BaseUrl);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Create Account</h3>

              {message && (
                <div className="alert alert-success text-center">
                  {message}
                </div>
              )}

              {error && (
                <div className="alert alert-danger text-center">
                  {error}
                </div>
              )}

              <form onSubmit={sendForm}>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={register.username}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter username"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={register.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={register.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter password"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={register.confirmPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Confirm password"
                    required
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-dark rounded-3">
                    Register
                  </button>
                </div>
              </form>

              <p className="text-center mt-3">
                Already have an account?{" "}
                <a href="/login" className="text-decoration-none">
                  Login
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}