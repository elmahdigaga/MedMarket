import React from "react";

const Register = () => {
    return (
        <div role="main" className="main shop py-4">
            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <h2 className="font-weight-bold text-5 mb-0">
                            Register
                        </h2>
                        <form action="/" id="frmSignUp" method="post">
                            <div className="row">
                                <div className="form-group col">
                                    <label className="form-label text-color-dark text-3">
                                        First name{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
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
                                        Username or email address{" "}
                                        <span className="text-color-danger">
                                            *
                                        </span>
                                    </label>
                                    <input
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
                                    <input
                                        type="Text"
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
                                        <a
                                            to="#"
                                            className="text-decoration-none"
                                        >
                                            privacy policy.
                                        </a>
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
                                            Already have an account
                                        </span>
                                    </div>
                                    <a
                                        to="#"
                                        className="btn btn-primary-scale-2 btn-modern w-100 text-transform-none rounded-0 font-weight-bold align-items-center d-inline-flex justify-content-center text-3 py-3"
                                        data-loading-text="Loading..."
                                    >
                                        Login
                                    </a>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
