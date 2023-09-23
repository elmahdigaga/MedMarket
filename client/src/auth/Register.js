import React from "react";
import { Link, withRouter } from "react-router-dom";

const Register = () => {
    return (
        <>
            {/* Default form register */}
            <div className="container">
                <div className="row">
                    <div className="col-sm">
                        <form className="text-center p-2 mt-3" action="#!">
                            <p className="h4 mb-4">Register</p>
                            <div className="form-row mb-4">
                                <div className="col">
                                    {/* First name */}
                                    <input
                                        type="text"
                                        id="defaultRegisterFormFirstName"
                                        className="form-control"
                                        placeholder="First name"
                                    />
                                </div>
                                <div className="col">
                                    {/* Last name */}
                                    <input
                                        type="text"
                                        id="defaultRegisterFormLastName"
                                        className="form-control"
                                        placeholder="Last name"
                                    />
                                </div>
                            </div>
                            {/* E-mail */}
                            <input
                                type="email"
                                id="defaultRegisterFormEmail"
                                className="form-control mb-4"
                                placeholder="E-mail"
                            />
                            {/* Location */}
                            <div className="form-row mb-4">
                                <div className="col">
                                    {/* Address */}
                                    <input
                                        type="text"
                                        id="defaultRegisterFormAddress"
                                        className="form-control"
                                        placeholder="Address"
                                    />
                                </div>
                                <div className="col">
                                    {/* City */}
                                    <input
                                        type="text"
                                        id="defaultRegisterFormCity"
                                        className="form-control"
                                        placeholder="City"
                                    />
                                </div>
                                <div className="col">
                                    {/* Zip code */}
                                    <input
                                        type="number"
                                        id="defaultRegisterFormZipCode"
                                        className="form-control"
                                        placeholder="Zip code"
                                    />
                                </div>
                            </div>
                            {/* Password */}
                            <input
                                type="password"
                                id="defaultRegisterFormPassword"
                                className="form-control"
                                placeholder="Password"
                                aria-describedby="defaultRegisterFormPasswordHelpBlock"
                            />
                            <small
                                id="defaultRegisterFormPasswordHelpBlock"
                                className="form-text text-muted mb-4"
                            >
                                At least 8 characters and 1 digit
                            </small>
                            {/* Register button */}
                            <button
                                className="btn btn-default my-4 btn-block"
                                type="submit"
                            >
                                Register
                            </button>
                            {/* Login */}
                            <p>
                                Already a member?
                                <Link to="/login"> Login</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
            {/* Default form register */}
        </>
    );
};

export default withRouter(Register);
