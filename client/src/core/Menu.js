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
                <ul className="navbar-nav ml-auto nav-flex-icons">
                    <li className="nav-item">
                        <Link className="nav-link waves-effect waves-light">
                            <i className="fab fa-twitter"></i>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link waves-effect waves-light">
                            <i className="fab fa-google-plus-g"></i>
                        </Link>
                    </li>
                    <li className="nav-item dropdown">
                        <Link
                            className="nav-link dropdown-toggle"
                            id="navbarDropdownMenuLink-333"
                            data-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                        >
                            <i className="fas fa-user"></i>
                        </Link>
                        <div
                            className="dropdown-menu dropdown-menu-right dropdown-default"
                            aria-labelledby="navbarDropdownMenuLink-333"
                        >
                            <Link className="dropdown-item" to="#">
                                Action
                            </Link>
                            <Link className="dropdown-item" to="#">
                                Another action
                            </Link>
                            <Link className="dropdown-item" to="#">
                                Something else here
                            </Link>
                        </div>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default withRouter(Menu);
