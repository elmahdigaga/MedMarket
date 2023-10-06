import React, { useState } from "react";
import { Link, withRouter } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";
import Breadcrumb from "../core/Breadcrumb";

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
        <>
            <Breadcrumb title="Connect" currentPath="Login" />

            <section className="login-page section-b-space">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <h3>Login</h3>
                            <div className="theme-card">
                                <form
                                    className="theme-form"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            onChange={handleChange}
                                            id="email"
                                            placeholder="Email"
                                            required=""
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="review">Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            onChange={handleChange}
                                            id="password"
                                            placeholder="Enter your password"
                                            required=""
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-solid"
                                    >
                                        Login
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 right-login">
                            <h3>New Customer</h3>
                            <div className="theme-card authentication-right">
                                <h6 className="title-font">Create A Account</h6>
                                <p>
                                    Sign up for a free account at our store.
                                    Registration is quick and easy. It allows
                                    you to be able to order from our shop. To
                                    start shopping click register.
                                </p>
                                <Link to="/register" className="btn btn-solid">
                                    Register
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default withRouter(Login);
