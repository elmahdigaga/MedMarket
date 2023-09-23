import React from "react";
import { Link, withRouter } from "react-router-dom";

const Login = () => {
    return (
        <>
            {/* Default form login */}
            <div className="container">
                <div className="row">
                    <div className="col-sm">
                        <form className="text-center p-5 mt-5" action="#!">
                            <p className="h4 mb-4">Login</p>
                            {/* Email */}
                            <input
                                type="email"
                                id="defaultLoginFormEmail"
                                className="form-control mb-4"
                                placeholder="E-mail"
                            />
                            {/* Password */}
                            <input
                                type="password"
                                id="defaultLoginFormPassword"
                                className="form-control mb-4"
                                placeholder="Password"
                            />
                            <div className="d-flex justify-content-around">
                                <div>
                                    {/* Remember me */}
                                    <div className="custom-control custom-checkbox">
                                        <input
                                            type="checkbox"
                                            className="custom-control-input"
                                            id="defaultLoginFormRemember"
                                        />
                                        <label
                                            className="custom-control-label"
                                            htmlFor="defaultLoginFormRemember"
                                        >
                                            Remember me
                                        </label>
                                    </div>
                                </div>
                                {/* Forgot password
                    <div>
                        <Link to="">Forgot password?</Link>
                    </div>
                    */}
                            </div>
                            {/* Login button */}
                            <button
                                className="btn btn-default btn-block my-4"
                                type="submit"
                            >
                                Login
                            </button>
                            {/* Register */}
                            <p>
                                Not a member?
                                <Link to="/register"> Register</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
            {/* Default form login */}
        </>
    );
};

export default withRouter(Login);
