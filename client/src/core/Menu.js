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

    function openSearch() {
        document.getElementById("search-overlay").style.display = "block";
    }

    function closeSearch() {
        document.getElementById("search-overlay").style.display = "none";
    }

    return (
        <>
            {/* header start */}
            <header id="sticky-header" className="style-light header-compact">
                <div className="mobile-fix-option" />
                <div className="top-header top-header-theme">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="header-contact">
                                    <ul>
                                        <li>Welcome to MedMarket</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6 text-end">
                                <ul className="header-dropdown">
                                    {isAuth() && (
                                        <li className="mobile-wishlist pe-0">
                                            <Link to="/favorites">
                                                <i
                                                    className="fa fa-heart"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </li>
                                    )}
                                    <li className="onhover-dropdown mobile-account">
                                        <i
                                            className="fa fa-user"
                                            aria-hidden="true"
                                        />
                                        My Account
                                        <ul className="onhover-show-div">
                                            {!isAuth() && (
                                                <>
                                                    <li>
                                                        <Link to="/login">
                                                            Login
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link to="/register">
                                                            Register
                                                        </Link>
                                                    </li>
                                                </>
                                            )}
                                            {isAuth() && (
                                                <>
                                                    <li>
                                                        <Link to="/profile">
                                                            Profile
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link
                                                            to=""
                                                            onClick={logout}
                                                        >
                                                            Logout
                                                        </Link>
                                                    </li>
                                                </>
                                            )}
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="main-menu">
                                <div className="menu-left">
                                    <div className="brand-logo">
                                        <Link to="/">
                                            <img
                                                src="assets/images/icon/logo/37.png"
                                                className="img-fluid blur-up lazyload"
                                                alt=""
                                            />
                                        </Link>
                                    </div>
                                </div>
                                <div>
                                    <form className="form_search" role="form">
                                        <input
                                            id="query search-autocomplete"
                                            type="search"
                                            placeholder="Search any Device or Gadgets..."
                                            className="nav-search nav-search-field"
                                            aria-expanded="true"
                                        />
                                        <button
                                            type="submit"
                                            name="nav-submit-button"
                                            className="btn-search"
                                        >
                                            <i className="ti-search" />
                                        </button>
                                    </form>
                                </div>
                                <div className="menu-right pull-right">
                                    <div>
                                        <div className="icon-nav">
                                            <ul>
                                                <li className="onhover-div mobile-search d-xl-none d-inline-block">
                                                    <div>
                                                        <img
                                                            src="assets/images/icon/search.png"
                                                            onClick={openSearch}
                                                            className="img-fluid blur-up lazyload"
                                                            alt=""
                                                        />
                                                        <i
                                                            className="ti-search"
                                                            onClick={openSearch}
                                                        />
                                                    </div>
                                                    <div
                                                        id="search-overlay"
                                                        className="search-overlay"
                                                    >
                                                        <div>
                                                            <span
                                                                className="closebtn"
                                                                onClick={
                                                                    closeSearch
                                                                }
                                                                title="Close Overlay"
                                                            >
                                                                ×
                                                            </span>
                                                            <div className="overlay-content">
                                                                <div className="container">
                                                                    <div className="row">
                                                                        <div className="col-xl-12">
                                                                            <form>
                                                                                <div className="form-group">
                                                                                    <input
                                                                                        type="text"
                                                                                        className="form-control"
                                                                                        id="exampleInputPassword1"
                                                                                        placeholder="Search a Product"
                                                                                    />
                                                                                </div>
                                                                                <button
                                                                                    type="submit"
                                                                                    className="btn btn-primary"
                                                                                >
                                                                                    <i className="fa fa-search" />
                                                                                </button>
                                                                            </form>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="onhover-div mobile-setting">
                                                    <div>
                                                        <img
                                                            src="assets/images/icon/setting.png"
                                                            className="img-fluid blur-up lazyload"
                                                            alt=""
                                                        />
                                                        <i className="ti-settings" />
                                                    </div>
                                                    <div className="show-div setting">
                                                        <h6>language</h6>
                                                        <ul>
                                                            <li>
                                                                <Link to="#">
                                                                    english
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link to="#">
                                                                    french
                                                                </Link>
                                                            </li>
                                                        </ul>
                                                        <h6>currency</h6>
                                                        <ul className="list-inline">
                                                            <li>
                                                                <Link to="#">
                                                                    euro
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link to="#">
                                                                    rupees
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link to="#">
                                                                    pound
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link to="#">
                                                                    doller
                                                                </Link>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                {isAuth() && (
                                                    <li className="onhover-div mobile-cart">
                                                        <div>
                                                            <img
                                                                src="assets/images/icon/cart.png"
                                                                className="img-fluid blur-up lazyload"
                                                                alt=""
                                                            />
                                                            <i className="ti-shopping-cart" />
                                                        </div>
                                                        <span className="cart_qty_cls">
                                                            0
                                                        </span>
                                                        <ul className="show-div shopping-cart">
                                                            <li>
                                                                <div className="media">
                                                                    <Link to="#">
                                                                        <img
                                                                            alt=""
                                                                            className="me-3"
                                                                            src="assets/images/fashion/product/1.jpg"
                                                                        />
                                                                    </Link>
                                                                    <div className="media-body">
                                                                        <Link to="#">
                                                                            <h4>
                                                                                item
                                                                                name
                                                                            </h4>
                                                                        </Link>
                                                                        <h4>
                                                                            <span>
                                                                                1
                                                                                x
                                                                                $
                                                                                299.00
                                                                            </span>
                                                                        </h4>
                                                                    </div>
                                                                </div>
                                                                <div className="close-circle">
                                                                    <Link to="#">
                                                                        <i
                                                                            className="fa fa-times"
                                                                            aria-hidden="true"
                                                                        />
                                                                    </Link>
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div className="media">
                                                                    <Link to="#">
                                                                        <img
                                                                            alt=""
                                                                            className="me-3"
                                                                            src="assets/images/fashion/product/2.jpg"
                                                                        />
                                                                    </Link>
                                                                    <div className="media-body">
                                                                        <Link to="#">
                                                                            <h4>
                                                                                item
                                                                                name
                                                                            </h4>
                                                                        </Link>
                                                                        <h4>
                                                                            <span>
                                                                                1
                                                                                x
                                                                                $
                                                                                299.00
                                                                            </span>
                                                                        </h4>
                                                                    </div>
                                                                </div>
                                                                <div className="close-circle">
                                                                    <Link to="#">
                                                                        <i
                                                                            className="fa fa-times"
                                                                            aria-hidden="true"
                                                                        />
                                                                    </Link>
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div className="total">
                                                                    <h5>
                                                                        subtotal
                                                                        :{" "}
                                                                        <span>
                                                                            $299.00
                                                                        </span>
                                                                    </h5>
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div className="buttons">
                                                                    <Link
                                                                        to="/cart"
                                                                        className="view-cart"
                                                                    >
                                                                        view
                                                                        cart
                                                                    </Link>{" "}
                                                                    <Link
                                                                        to="/checkout"
                                                                        className="checkout"
                                                                    >
                                                                        checkout
                                                                    </Link>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {/* header end */}
        </>
    );
};

export default withRouter(Menu);
