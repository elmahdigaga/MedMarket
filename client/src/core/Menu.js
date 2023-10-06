import React from "react";
import { Link, withRouter } from "react-router-dom";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import "toastr/build/toastr.min.js";

import { API_URL } from "../config";

const Menu = (props) => {
    const jwt_token = JSON.parse(localStorage.getItem("jwt_token"));

    const logout = () => {
        fetch(`${API_URL}/logout`, {
            headers: {
                Authorization: `Bearer ${jwt_token.token}`,
            },
        })
            .then(() => {
                toastr.success("User logged-out succefully");
                localStorage.removeItem("jwt_token");
                props.history.push("/");
            })
            .catch((error) => {
                toastr.error(error);
            });
    };

    const isAuth = () => {
        if (jwt_token) {
            return jwt_token;
        }
        return false;
    };

    return (
        <>
            <header
                id="header"
                data-plugin-options="{'stickyEnabled': true, 'stickyEnableOnBoxed': true, 'stickyEnableOnMobile': false, 'stickyStartAt': 135, 'stickySetTop': '-135px', 'stickyChangeLogo': true}"
            >
                <div className="header-body header-body-bottom-border-fixed box-shadow-none border-top-0">
                    <div className="header-container container">
                        <div className="header-row py-2">
                            <div className="header-column w-100">
                                <div className="header-row justify-content-between">
                                    <div className="header-logo z-index-2 col-lg-2 px-0">
                                        <Link to="/">
                                            <img
                                                alt="MedMarket"
                                                width={100}
                                                height={48}
                                                data-sticky-width={82}
                                                data-sticky-height={40}
                                                data-sticky-top={84}
                                                src="img/logo-default-slim.png"
                                            />
                                        </Link>
                                    </div>
                                    <div className="header-nav-features header-nav-features-no-border col-lg-5 col-xl-6 px-0 ms-0">
                                        <div className="header-nav-feature ps-lg-5 pe-lg-4">
                                            <form
                                                role="search"
                                                action="page-search-results.html"
                                                method="get"
                                            >
                                                <div className="search-with-select">
                                                    <Link
                                                        to="#"
                                                        className="mobile-search-toggle-btn me-2"
                                                        data-toggle-class="open"
                                                    >
                                                        <i className="icons icon-magnifier text-color-dark text-color-hover-primary" />
                                                    </Link>
                                                    <div className="search-form-wrapper input-group">
                                                        <input
                                                            className="form-control text-1"
                                                            id="headerSearch"
                                                            name="q"
                                                            type="search"
                                                            defaultValue=""
                                                            placeholder="Search..."
                                                        />
                                                        <div className="search-form-select-wrapper">
                                                            <div className="custom-select-1">
                                                                <select
                                                                    name="category"
                                                                    className="form-control form-select"
                                                                >
                                                                    <option
                                                                        value="all"
                                                                        selected=""
                                                                    >
                                                                        All
                                                                        Categories
                                                                    </option>
                                                                    <option value="fashion">
                                                                        Fashion
                                                                    </option>
                                                                    <option value="electronics">
                                                                        Electronics
                                                                    </option>
                                                                    <option value="homegarden">
                                                                        Home
                                                                        &amp;
                                                                        Garden
                                                                    </option>
                                                                    <option value="motors">
                                                                        Motors
                                                                    </option>
                                                                    <option value="features">
                                                                        Features
                                                                    </option>
                                                                </select>
                                                            </div>
                                                            <button
                                                                className="btn"
                                                                type="submit"
                                                                aria-label="Search"
                                                            >
                                                                <i className="icons icon-magnifier header-nav-top-icon text-color-dark" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <ul className="header-extra-info col-lg-3 col-xl-2 ps-2 ps-xl-0 ms-lg-3 d-none d-lg-block">
                                        <li className="d-none d-sm-inline-flex ms-0">
                                            <div className="header-extra-info-icon ms-lg-4">
                                                <i className="icons icon-phone text-3 text-color-dark position-relative top-1" />
                                            </div>
                                            <div className="header-extra-info-text">
                                                <label className="text-1 font-weight-semibold text-color-default">
                                                    CALL US NOW
                                                </label>
                                                <strong className="text-4">
                                                    <Link
                                                        to="tel:+1234567890"
                                                        className="text-color-hover-primary text-decoration-none"
                                                    >
                                                        +123 4567 890
                                                    </Link>
                                                </strong>
                                            </div>
                                        </li>
                                    </ul>
                                    <div className="d-flex col-auto col-lg-2 pe-0 ps-0 ps-xl-3">
                                        <ul className="header-extra-info">
                                            {!isAuth() && (
                                                <li className="ms-0 ms-xl-4">
                                                    <div className="header-extra-info-icon">
                                                        <Link
                                                            to="/login"
                                                            className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                        >
                                                            <i className="icons icon-login"></i>
                                                        </Link>
                                                    </div>
                                                </li>
                                            )}
                                            {isAuth() && (
                                                <>
                                                    <li className="ms-0 ms-xl-4">
                                                        <div className="header-extra-info-icon">
                                                            <Link
                                                                to="/profile"
                                                                className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                            >
                                                                <i className="icons icon-user" />
                                                            </Link>
                                                        </div>
                                                    </li>
                                                    <li className="me-2 ms-3">
                                                        <div className="header-extra-info-icon">
                                                            <Link
                                                                to="/"
                                                                className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                            >
                                                                <i className="icons icon-heart" />
                                                            </Link>
                                                        </div>
                                                    </li>
                                                    <li className="ms-0 ms-xl-4">
                                                        <div className="header-extra-info-icon">
                                                            <span
                                                                onClick={logout}
                                                                className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                            >
                                                                <i className="icons icon-logout"></i>
                                                            </span>
                                                        </div>
                                                    </li>
                                                </>
                                            )}
                                        </ul>
                                        {/* <div className="header-nav-features ps-0 ms-1">
                                            <div className="header-nav-feature header-nav-features-cart header-nav-features-cart-big d-inline-flex top-2 ms-2">
                                                <Link
                                                    to="#"
                                                    className="header-nav-features-toggle"
                                                    aria-label=""
                                                >
                                                    <img
                                                        src="img/icons/icon-cart-big.svg"
                                                        height={30}
                                                        alt=""
                                                        className="header-nav-top-icon-img"
                                                    />
                                                    <span className="cart-info">
                                                        <span className="cart-qty">
                                                            1
                                                        </span>
                                                    </span>
                                                </Link>
                                                <div
                                                    className="header-nav-features-dropdown"
                                                    id="headerTopCartDropdown"
                                                >
                                                    <ol className="mini-products-list">
                                                        <li className="item">
                                                            <Link
                                                                to="#"
                                                                title="Camera X1000"
                                                                className="product-image"
                                                            >
                                                                <img
                                                                    src="img/products/product-1.jpg"
                                                                    alt="Camera X1000"
                                                                />
                                                            </Link>
                                                            <div className="product-details">
                                                                <p className="product-name">
                                                                    <Link to="#">
                                                                        Camera
                                                                        X1000{" "}
                                                                    </Link>
                                                                </p>
                                                                <p className="qty-price">
                                                                    1X{" "}
                                                                    <span className="price">
                                                                        $890
                                                                    </span>
                                                                </p>
                                                                <Link
                                                                    to="#"
                                                                    title="Remove This Item"
                                                                    className="btn-remove"
                                                                >
                                                                    <i className="fas fa-times" />
                                                                </Link>
                                                            </div>
                                                        </li>
                                                    </ol>
                                                    <div className="totals">
                                                        <span className="label">
                                                            Total:
                                                        </span>
                                                        <span className="price-total">
                                                            <span className="price">
                                                                $890
                                                            </span>
                                                        </span>
                                                    </div>
                                                    <div className="actions">
                                                        <Link
                                                            className="btn btn-dark"
                                                            to="#"
                                                        >
                                                            View Cart
                                                        </Link>
                                                        <Link
                                                            className="btn btn-primary"
                                                            to="#"
                                                        >
                                                            Checkout
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                            <div className="header-column justify-content-end">
                                <div className="header-row"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default withRouter(Menu);
