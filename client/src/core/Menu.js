import React from "react";
import { Link, withRouter } from "react-router-dom";

const isActive = (history, path) => {
    return history.location.pathname === path ? "active" : "";
};

const Menu = (props) => {
    return (
        <nav className="mb-1 navbar navbar-expand-lg navbar-dark default-color">
            <Link className="navbar-brand" to="#">
                MedMarket
            </Link>
            <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent-333"
                aria-controls="navbarSupportedContent-333"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent-333"
            >
                <ul className="navbar-nav mr-auto">
                    <li className={`nav-item ${isActive(props.history, "/")}`}>
                        <Link className="nav-link" to="/">
                            Home
                        </Link>
                    </li>
                </ul>
                <ul className="navbar-nav ml-auto nav-flex-icons">
                    <li
                        className={`nav-item ${isActive(
                            props.history,
                            "/login"
                        )}`}
                    >
                        <Link className="nav-link" to="/login">
                            Login
                        </Link>
                    </li>
                    <li
                        className={`nav-item ${isActive(
                            props.history,
                            "/register"
                        )}`}
                    >
                        <Link className="nav-link" to="/register">
                            Register
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default withRouter(Menu);
