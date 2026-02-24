import React from "react";
import { NavLink } from "react-router-dom";

export default function Sesion({ banners }) {

    return (
        <div className="container py-5">
            <div className="row g-4">
                {banners.map((banner, index) => (
                    <div key={index} className="col-md-6 col-lg-4">
                        <div className="card border-0 overflow-hidden position-relative">

                            <img
                                src={banner.img}
                                className="card-img"
                                alt={banner.category}
                                style={{ height: "300px", objectFit: "cover" }}
                            />

                            <div
                                className="card-img-overlay d-flex flex-column justify-content-between text-white p-4"
                                style={{ background: "rgba(0,0,0,0.3)" }}
                            >
                                <div>
                                    <h4 className="fw-bold">{banner.category}</h4>
                                    <p>{banner.info}</p>
                                </div>
                                <NavLink to={banner.to}
                                    className="btn btn-light btn-sm align-self-start">                  Shop Now
                                </NavLink>

                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}