import React, { useState, useEffect } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";
import Breadcrumb from "../core/Breadcrumb";

const Profile = () => {
    const jwt_token = JSON.parse(localStorage.getItem("jwt_token"));

    const [user, setUser] = useState({
        firstName: jwt_token.user.firstName,
        lastName: jwt_token.user.lastName,
        location: {
            address: jwt_token.user.location.address,
            city: jwt_token.user.location.city._id,
        },
        email: jwt_token.user.email,
        password: "",
    });

    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState(
        jwt_token.user.location.city.name
    );
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    useEffect(() => {
        fetch(`${API_URL}/cities`)
            .then((res) => res.json())
            .then((data) => {
                setCities(data.cities);
            })
            .catch((error) => console.error(error));
    }, []);

    const handleChange = (event) => {
        const { id, value } = event.target;

        if (id === "address" || id === "city") {
            setUser((prevUser) => ({
                ...prevUser,
                location: {
                    ...prevUser.location,
                    [id]: value,
                },
            }));
            if (id === "city") {
                setSelectedCity(value);
            }
        } else if (id === "password") {
            setUser((prevUser) => ({
                ...prevUser,
                password: value,
            }));
        } else if (id === "confirm-password") {
            setPasswordConfirmation(value);
        } else {
            setUser((prevUser) => ({
                ...prevUser,
                [id]: value,
            }));
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (user.password !== passwordConfirmation) {
            toastr.error("Password and confirm password do not match.");
            return;
        }

        fetch(`${API_URL}/users/${jwt_token.user._id}`, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${jwt_token.token}`,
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
                    toastr.success("Saved settings succefully");
                    localStorage.setItem("jwt_token", JSON.stringify(data));
                }
            })
            .catch((error) => {
                toastr.error(error);
            });

        setUser((prevUser) => ({
            ...prevUser,
            password: "",
        }));
        setPasswordConfirmation("");
    };

    return (
        <>
            <Breadcrumb title="PROFILE" currentPath="PROFILE" />

            <section className="contact-page register-page">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <h3>PERSONAL DETAIL</h3>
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
                                            value={user.firstName}
                                            id="firstName"
                                            required=""
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="lastName">
                                            Last Name
                                        </label>
                                        <input
                                            type="text  "
                                            className="form-control"
                                            onChange={handleChange}
                                            value={user.lastName}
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
                                            value={user.email}
                                            id="email"
                                            required=""
                                        />
                                    </div>
                                </div>
                                <div className="form-row row">
                                    <div className="col-md-6">
                                        <label htmlFor="address">Address</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            onChange={handleChange}
                                            value={user.location.address}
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
                                        >
                                            <option>{selectedCity}</option>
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
                                {/* <div className="form-row row">
                                    <div className="col-md-6">
                                        <label htmlFor="password">
                                            Password
                                        </label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            onChange={handleChange}
                                            value={user.password}
                                            id="password"
                                            required=""
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="confirm-password">
                                            Confirm Password
                                        </label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            onChange={handleChange}
                                            value={passwordConfirmation}
                                            id="confirm-password"
                                            required=""
                                        />
                                    </div>
                                </div> */}
                                <button type="submit" className="btn btn-solid">
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Profile;
