import React, { useState, useEffect } from "react";
import { Link, withRouter } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";
import Breadcrumb from "../core/Breadcrumb";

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
                Accept: "application/json",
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
        <>
            <Breadcrumb title="CREATE ACCOUNT" currentPath="REGISTER" />

            <section className="register-page section-b-space">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h3>REGISTER</h3>
                            <div className="theme-card">
                                <form
                                    className="theme-form"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="form-row row">
                                        <div className="col-md-6">
                                            <label htmlFor="firstName">
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                onChange={handleChange}
                                                id="firstName"
                                                required=""
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="lastName">
                                                Last Name
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                onChange={handleChange}
                                                id="lastName"
                                                required=""
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row row">
                                        <div className="col-md-12">
                                            <label htmlFor="email">Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                onChange={handleChange}
                                                id="email"
                                                required=""
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row row">
                                        <div className="col-md-6">
                                            <label htmlFor="address">
                                                Address
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                onChange={handleChange}
                                                id="address"
                                                required=""
                                            />
                                        </div>
                                        <div className="col-md-6 select_input">
                                            <label htmlFor="city">City</label>
                                            <select
                                                onChange={handleChange}
                                                id="city"
                                                className="form-control"
                                                required=""
                                                value={selectedCity}
                                            >
                                                <option value="">
                                                    Select a city
                                                </option>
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
                                    <div className="form-row row">
                                        <div className="col-md-12">
                                            <label htmlFor="password">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                onChange={handleChange}
                                                id="password"
                                                required=""
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-solid"
                                    >
                                        Register
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default withRouter(Register);
