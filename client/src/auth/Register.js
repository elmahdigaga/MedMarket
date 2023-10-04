import React, { useState, useEffect } from "react";
import { Link, withRouter } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";

const Register = (props) => {
    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        location: {
            address: "",
            city: null,
        },
        email: "",
        password: "",
    });

    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("");

    useEffect(() => {
        fetch(`${API_URL}/cities`)
            .then((res) => res.json())
            .then((data) => {
                setCities(data.cities);
            })
            .catch((error) => console.error(error));
    }, []);

    const handleChange = (event) => {
        if (event.target.id === "address") {
            user.location = {
                address: event.target.value,
                city: user.location.city,
            };
        } else if (event.target.id === "city") {
            user.location = {
                address: user.location.address,
                city: event.target.value,
            };
            setSelectedCity(event.target.value);
        }
        setUser({ ...user, [event.target.id]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.error) {
                    toastr.warning(data.error);
                } else {
                    toastr.success("User registered succefully");
                    props.history.push("/login");
                }
            })
            .catch((error) => {
                toastr.error(error);
            });
    };

    return (
        <div role="main" className="main shop py-4">
            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <h2 className="font-weight-bold text-5 mb-0">
                            Register
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        First name{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        onChange={handleChange}
                                        id="firstName"
                                        type="text"
                                        defaultValue=""
                                        className="form-control form-control-lg text-4"
                                        required=""
                                    />
                                </div>
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        Last name{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        onChange={handleChange}
                                        id="lastName"
                                        type="text"
                                        defaultValue=""
                                        className="form-control form-control-lg text-4"
                                        required=""
                                    />
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        Email{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        onChange={handleChange}
                                        id="email"
                                        type="text"
                                        defaultValue=""
                                        className="form-control form-control-lg text-4"
                                        required=""
                                    />
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        Address{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        onChange={handleChange}
                                        id="address"
                                        type="text"
                                        defaultValue=""
                                        className="form-control form-control-lg text-4"
                                        required=""
                                    />
                                </div>
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        City{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <select
                                        onChange={handleChange}
                                        id="city"
                                        className="form-control form-control-lg text-4"
                                        required=""
                                        value={selectedCity}
                                    >
                                        <option value="">Select a city</option>
                                        {cities.map((city) => (
                                            <option
                                                key={city._id}
                                                value={city._id}
                                            >
                                                {city.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        Password{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
                                        onChange={handleChange}
                                        id="password"
                                        type="password"
                                        defaultValue=""
                                        className="form-control form-control-lg text-4"
                                        required=""
                                    />
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-group col">
                                    <p className="text-2 mb-2">
                                        Your personal data will be used to
                                        support your experience throughout this
                                        website, to manage access to your
                                        account, and for other purposes
                                        described in our{" "}
                                        <Link
                                            to="#"
                                            className="text-decoration-none"
                                        >
                                            privacy policy.
                                        </Link>
                                    </p>
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-group col">
                                    <button
                                        type="submit"
                                        className="btn btn-dark btn-modern w-100 text-uppercase rounded-0 font-weight-bold text-3 py-3"
                                        data-loading-text="Loading..."
                                    >
                                        Register
                                    </button>
                                    <div className="divider">
                                        <span className="bg-light px-4 position-absolute left-50pct top-50pct transform3dxy-n50">
                                            or
                                        </span>
                                    </div>
                                    <Link
                                        to="/login"
                                        className="btn btn-primary-scale-2 btn-modern w-100 text-transform-none rounded-0 font-weight-bold align-items-center d-inline-flex justify-content-center text-3 py-3"
                                        data-loading-text="Loading..."
                                    >
                                        Login
                                    </Link>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default withRouter(Register);
