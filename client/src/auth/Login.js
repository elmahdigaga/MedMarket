import React, { useState } from "react";
import { Link, withRouter } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";

const Login = (props) => {
    const [user, setUser] = useState({
        email: "",
        password: "",
    });

    const handleChange = (event) => {
        setUser({ ...user, [event.target.id]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        fetch(`${API_URL}/login`, {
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
                    toastr.success("User logged-in succefully");
                    localStorage.setItem("jwt_token", JSON.stringify(data));
                    props.history.push("/");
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
                    <div className="col-md-6 col-lg-5 mb-5 mb-lg-0">
                        <h2 className="font-weight-bold text-5 mb-0">Login</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        Email address{" "}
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
                            {/* <div className="row justify-content-between">
                                <div className="form-group col-md-auto">
                                    <div className="custom-control custom-checkbox">
                                        <input
                                            type="checkbox"
                                            className="custom-control-input"
                                            id="rememberme"
                                        />
                                        <label
                                            className="form-label custom-control-label cur-pointer text-2"
                                            htmlFor="rememberme"
                                        >
                                            Remember Me
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-auto">
                                    <Link
                                        className="text-decoration-none text-color-dark text-color-hover-primary font-weight-semibold text-2"
                                        to="#"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>
                            </div> */}
                            <div className="row">
                                <div className="form-group col">
                                    <button
                                        type="submit"
                                        className="btn btn-dark btn-modern w-100 text-uppercase rounded-0 font-weight-bold text-3 py-3"
                                        data-loading-text="Loading..."
                                    >
                                        Login
                                    </button>
                                    <div className="divider">
                                        <span className="bg-light px-4 position-absolute left-50pct top-50pct transform3dxy-n50">
                                            or
                                        </span>
                                    </div>
                                    <Link
                                        to="/register"
                                        className="btn btn-primary-scale-2 btn-modern w-100 text-transform-none rounded-0 font-weight-bold align-items-center d-inline-flex justify-content-center text-3 py-3"
                                        data-loading-text="Loading..."
                                    >
                                        Register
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

export default withRouter(Login);
