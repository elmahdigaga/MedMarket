import React from "react";

const Home = () => {
    return (
        <div className="body">
            <div
                className="notice-top-bar bg-primary"
                data-sticky-start-at={180}
            >
                <button
                    className="hamburguer-btn hamburguer-btn-light notice-top-bar-close m-0 active"
                    data-set-active="false"
                >
                    <span className="close">
                        <span />
                        <span />
                    </span>
                </button>
                <div className="container">
                    <div className="row justify-content-center py-2">
                        <div className="col-9 col-md-12 text-center">
                            <p className="text-color-light font-weight-semibold mb-0">
                                Get Up to <strong>40% OFF</strong> New-Season
                                Styles{" "}
                                <a
                                    to="#"
                                    className="btn btn-primary-scale-2 btn-modern btn-px-2 btn-py-1 ms-2"
                                >
                                    MEN
                                </a>{" "}
                                <a
                                    to="#"
                                    className="btn btn-primary-scale-2 btn-modern btn-px-2 btn-py-1 ms-1 me-2"
                                >
                                    WOMAN
                                </a>{" "}
                                <span className="opacity-6 text-1">
                                    * Limited time only.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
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
                                        <a to="index.html">
                                            <img
                                                alt="Porto"
                                                width={100}
                                                height={48}
                                                data-sticky-width={82}
                                                data-sticky-height={40}
                                                data-sticky-top={84}
                                                src="%PUBLIC_URL%/design/img/logo-default-slim.png"
                                            />
                                        </a>
                                    </div>
                                    <div className="header-nav-features header-nav-features-no-border col-lg-5 col-xl-6 px-0 ms-0">
                                        <div className="header-nav-feature ps-lg-5 pe-lg-4">
                                            <form
                                                role="search"
                                                action="page-search-results.html"
                                                method="get"
                                            >
                                                <div className="search-with-select">
                                                    <a
                                                        to="#"
                                                        className="mobile-search-toggle-btn me-2"
                                                        data-toggle-class="open"
                                                    >
                                                        <i className="icons icon-magnifier text-color-dark text-color-hover-primary" />
                                                    </a>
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
                                                    <a
                                                        to="tel:+1234567890"
                                                        className="text-color-hover-primary text-decoration-none"
                                                    >
                                                        +123 4567 890
                                                    </a>
                                                </strong>
                                            </div>
                                        </li>
                                    </ul>
                                    <div className="d-flex col-auto col-lg-2 pe-0 ps-0 ps-xl-3">
                                        <ul className="header-extra-info">
                                            <li className="ms-0 ms-xl-4">
                                                <div className="header-extra-info-icon">
                                                    <a
                                                        to="#"
                                                        className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                    >
                                                        <i className="icons icon-user" />
                                                    </a>
                                                </div>
                                            </li>
                                            <li className="me-2 ms-3">
                                                <div className="header-extra-info-icon">
                                                    <a
                                                        to="#"
                                                        className="text-decoration-none text-color-dark text-color-hover-primary text-2"
                                                    >
                                                        <i className="icons icon-heart" />
                                                    </a>
                                                </div>
                                            </li>
                                        </ul>
                                        <div className="header-nav-features ps-0 ms-1">
                                            <div className="header-nav-feature header-nav-features-cart header-nav-features-cart-big d-inline-flex top-2 ms-2">
                                                <a
                                                    to="#"
                                                    className="header-nav-features-toggle"
                                                    aria-label=""
                                                >
                                                    <img
                                                        src="%PUBLIC_URL%/design/img/icons/icon-cart-big.svg"
                                                        height={30}
                                                        alt=""
                                                        className="header-nav-top-icon-img"
                                                    />
                                                    <span className="cart-info">
                                                        <span className="cart-qty">
                                                            1
                                                        </span>
                                                    </span>
                                                </a>
                                                <div
                                                    className="header-nav-features-dropdown"
                                                    id="headerTopCartDropdown"
                                                >
                                                    <ol className="mini-products-list">
                                                        <li className="item">
                                                            <a
                                                                to="#"
                                                                title="Camera X1000"
                                                                className="product-image"
                                                            >
                                                                <img
                                                                    src="%PUBLIC_URL%/design/img/products/product-1.jpg"
                                                                    alt="Camera X1000"
                                                                />
                                                            </a>
                                                            <div className="product-details">
                                                                <p className="product-name">
                                                                    <a to="#">
                                                                        Camera
                                                                        X1000{" "}
                                                                    </a>
                                                                </p>
                                                                <p className="qty-price">
                                                                    1X{" "}
                                                                    <span className="price">
                                                                        $890
                                                                    </span>
                                                                </p>
                                                                <a
                                                                    to="#"
                                                                    title="Remove This Item"
                                                                    className="btn-remove"
                                                                >
                                                                    <i className="fas fa-times" />
                                                                </a>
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
                                                        <a
                                                            className="btn btn-dark"
                                                            to="#"
                                                        >
                                                            View Cart
                                                        </a>
                                                        <a
                                                            className="btn btn-primary"
                                                            to="#"
                                                        >
                                                            Checkout
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="header-column justify-content-end">
                                <div className="header-row"></div>
                            </div>
                        </div>
                    </div>
                    <div className="header-nav-bar header-nav-bar-top-border bg-light">
                        <div className="header-container container">
                            <div className="header-row">
                                <div className="header-column">
                                    <div className="header-row justify-content-end">
                                        <div
                                            className="header-nav header-nav-line header-nav-top-line header-nav-top-line-with-border justify-content-start"
                                            data-sticky-header-style="{'minResolution': 991}"
                                            data-sticky-header-style-active="{'margin-left': '105px'}"
                                            data-sticky-header-style-deactive="{'margin-left': '0'}"
                                        >
                                            <div className="header-nav-main header-nav-main-square header-nav-main-dropdown-no-borders header-nav-main-effect-3 header-nav-main-sub-effect-1 w-100">
                                                <nav className="collapse w-100">
                                                    <ul
                                                        className="nav nav-pills w-100"
                                                        id="mainNav"
                                                    >
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="index.html"
                                                            >
                                                                Home
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="index.html"
                                                                    >
                                                                        Landing
                                                                        Page
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="index.html#demos"
                                                                    >
                                                                        Demos{" "}
                                                                        <span className="tip tip-dark">
                                                                            hot
                                                                        </span>
                                                                    </a>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Classic
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-classic.html"
                                                                            >
                                                                                Classic
                                                                                -
                                                                                Original
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-classic-color.html"
                                                                            >
                                                                                Classic
                                                                                -
                                                                                Color
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-classic-light.html"
                                                                            >
                                                                                Classic
                                                                                -
                                                                                Light
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-classic-video.html"
                                                                            >
                                                                                Classic
                                                                                -
                                                                                Video
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-classic-video-light.html"
                                                                            >
                                                                                Classic
                                                                                -
                                                                                Video
                                                                                -
                                                                                Light
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Corporate
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                1
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-2.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                2
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-3.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                3
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-4.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                4
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-5.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                5
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-6.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                6
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-7.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                7
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-8.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                8
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-9.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                9
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-corporate-10.html"
                                                                            >
                                                                                Corporate
                                                                                -
                                                                                Version
                                                                                10
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index.html#demos"
                                                                            >
                                                                                More...
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Portfolio
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-portfolio.html"
                                                                            >
                                                                                Portfolio
                                                                                -
                                                                                Version
                                                                                1
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-portfolio-2.html"
                                                                            >
                                                                                Portfolio
                                                                                -
                                                                                Version
                                                                                2
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-portfolio-3.html"
                                                                            >
                                                                                Portfolio
                                                                                -
                                                                                Version
                                                                                3
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-portfolio-4.html"
                                                                            >
                                                                                Portfolio
                                                                                -
                                                                                Version
                                                                                4
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-portfolio-5.html"
                                                                            >
                                                                                Portfolio
                                                                                -
                                                                                Version
                                                                                5
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Blog
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-blog.html"
                                                                            >
                                                                                Blog
                                                                                -
                                                                                Version
                                                                                1
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-blog-2.html"
                                                                            >
                                                                                Blog
                                                                                -
                                                                                Version
                                                                                2
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-blog-3.html"
                                                                            >
                                                                                Blog
                                                                                -
                                                                                Version
                                                                                3
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-blog-4.html"
                                                                            >
                                                                                Blog
                                                                                -
                                                                                Version
                                                                                4
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-blog-5.html"
                                                                            >
                                                                                Blog
                                                                                -
                                                                                Version
                                                                                5
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        One Page
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-one-page.html"
                                                                            >
                                                                                One
                                                                                Page
                                                                                Original
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown dropdown-mega">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="elements.html"
                                                            >
                                                                Elements
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li>
                                                                    <div className="dropdown-mega-content">
                                                                        <div className="row">
                                                                            <div className="col-lg-3">
                                                                                <span className="dropdown-mega-sub-title">
                                                                                    Elements
                                                                                    1
                                                                                </span>
                                                                                <ul className="dropdown-mega-sub-nav">
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-accordions.html"
                                                                                        >
                                                                                            Accordions
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-alerts.html"
                                                                                        >
                                                                                            Alerts
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-animations.html"
                                                                                        >
                                                                                            Animations{" "}
                                                                                            <span className="tip tip-dark p-relative bottom-2">
                                                                                                hot
                                                                                            </span>
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-arrows.html"
                                                                                        >
                                                                                            Arrows
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-badges.html"
                                                                                        >
                                                                                            Badges
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-before-after.html"
                                                                                        >
                                                                                            Before
                                                                                            /
                                                                                            After
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-blockquotes.html"
                                                                                        >
                                                                                            Blockquotes
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-buttons.html"
                                                                                        >
                                                                                            Buttons
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-call-to-action.html"
                                                                                        >
                                                                                            Call
                                                                                            to
                                                                                            Action
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-cards.html"
                                                                                        >
                                                                                            Cards
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-carousels.html"
                                                                                        >
                                                                                            Carousels
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-cascading-images.html"
                                                                                        >
                                                                                            Cascading
                                                                                            Images
                                                                                        </a>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                            <div className="col-lg-3">
                                                                                <span className="dropdown-mega-sub-title">
                                                                                    Elements
                                                                                    2
                                                                                </span>
                                                                                <ul className="dropdown-mega-sub-nav">
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-content-rotate.html"
                                                                                        >
                                                                                            Content
                                                                                            Rotate
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-countdowns.html"
                                                                                        >
                                                                                            Countdowns
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-counters.html"
                                                                                        >
                                                                                            Counters
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-dividers.html"
                                                                                        >
                                                                                            Dividers
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-forms.html"
                                                                                        >
                                                                                            Forms
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-headings.html"
                                                                                        >
                                                                                            Headings
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-icons.html"
                                                                                        >
                                                                                            Icons
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-icon-boxes.html"
                                                                                        >
                                                                                            Icon
                                                                                            Boxes
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-image-frames.html"
                                                                                        >
                                                                                            Image
                                                                                            Frames{" "}
                                                                                            <span className="tip tip-dark p-relative bottom-2">
                                                                                                hot
                                                                                            </span>
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-image-gallery.html"
                                                                                        >
                                                                                            Image
                                                                                            Gallery
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-image-hotspots.html"
                                                                                        >
                                                                                            Image
                                                                                            Hotspots
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-lightboxes.html"
                                                                                        >
                                                                                            Lightboxes
                                                                                        </a>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                            <div className="col-lg-3">
                                                                                <span className="dropdown-mega-sub-title">
                                                                                    Elements
                                                                                    3
                                                                                </span>
                                                                                <ul className="dropdown-mega-sub-nav">
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-lists.html"
                                                                                        >
                                                                                            Lists
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-maps.html"
                                                                                        >
                                                                                            Maps
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-medias.html"
                                                                                        >
                                                                                            Medias
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-modals.html"
                                                                                        >
                                                                                            Modals
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-parallax.html"
                                                                                        >
                                                                                            Parallax
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-particles.html"
                                                                                        >
                                                                                            Particles
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-posts.html"
                                                                                        >
                                                                                            Posts
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-pricing-tables.html"
                                                                                        >
                                                                                            Pricing
                                                                                            Tables
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-process.html"
                                                                                        >
                                                                                            Process
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-progressbars.html"
                                                                                        >
                                                                                            Progress
                                                                                            Bars
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-random-images.html"
                                                                                        >
                                                                                            Random
                                                                                            Images
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-read-more.html"
                                                                                        >
                                                                                            Read
                                                                                            More
                                                                                        </a>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                            <div className="col-lg-3">
                                                                                <span className="dropdown-mega-sub-title">
                                                                                    Elements
                                                                                    4
                                                                                </span>
                                                                                <ul className="dropdown-mega-sub-nav">
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-sections.html"
                                                                                        >
                                                                                            Sections
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-shape-dividers.html"
                                                                                        >
                                                                                            Shape
                                                                                            Dividers
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-star-ratings.html"
                                                                                        >
                                                                                            Star
                                                                                            Ratings
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-sticky-elements.html"
                                                                                        >
                                                                                            Sticky
                                                                                            Elements
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-tables.html"
                                                                                        >
                                                                                            Tables
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-tabs.html"
                                                                                        >
                                                                                            Tabs
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-testimonials.html"
                                                                                        >
                                                                                            Testimonials
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-toggles.html"
                                                                                        >
                                                                                            Toggles
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-tooltips-popovers.html"
                                                                                        >
                                                                                            Tooltips
                                                                                            &amp;
                                                                                            Popovers
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-typography.html"
                                                                                        >
                                                                                            Typography
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-word-rotator.html"
                                                                                        >
                                                                                            Word
                                                                                            Rotator
                                                                                        </a>
                                                                                    </li>
                                                                                    <li>
                                                                                        <a
                                                                                            className="dropdown-item"
                                                                                            to="elements-360-image-viewer.html"
                                                                                        >
                                                                                            360º
                                                                                            Image
                                                                                            Viewer
                                                                                        </a>
                                                                                    </li>
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="#"
                                                            >
                                                                Features
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Headers
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-overview.html"
                                                                            >
                                                                                Overview
                                                                            </a>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Classic
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-classic.html"
                                                                                    >
                                                                                        Classic
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-classic-language-dropdown.html"
                                                                                    >
                                                                                        Classic
                                                                                        +
                                                                                        Language
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-classic-big-logo.html"
                                                                                    >
                                                                                        Classic
                                                                                        +
                                                                                        Big
                                                                                        Logo
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Flat
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-flat.html"
                                                                                    >
                                                                                        Flat
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-flat-top-bar.html"
                                                                                    >
                                                                                        Flat
                                                                                        +
                                                                                        Top
                                                                                        Bar
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-flat-top-bar-top-borders.html"
                                                                                    >
                                                                                        Flat
                                                                                        +
                                                                                        Top
                                                                                        Bar
                                                                                        +
                                                                                        Top
                                                                                        Border
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-flat-colored-top-bar.html"
                                                                                    >
                                                                                        Flat
                                                                                        +
                                                                                        Colored
                                                                                        Top
                                                                                        Bar
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-flat-borders.html"
                                                                                    >
                                                                                        Flat
                                                                                        +
                                                                                        Borders
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Center
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-center.html"
                                                                                    >
                                                                                        Center
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-center-double-navs.html"
                                                                                    >
                                                                                        Center
                                                                                        +
                                                                                        Double
                                                                                        Navs
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-center-nav-buttons.html"
                                                                                    >
                                                                                        Center
                                                                                        +
                                                                                        Nav
                                                                                        +
                                                                                        Buttons
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-center-below-slider.html"
                                                                                    >
                                                                                        Center
                                                                                        Below
                                                                                        Slider
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Floating
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-floating-bar.html"
                                                                                    >
                                                                                        Floating
                                                                                        Bar
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-floating-icons.html"
                                                                                    >
                                                                                        Floating
                                                                                        Icons
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-below-slider.html"
                                                                            >
                                                                                Below
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-full-video.html"
                                                                            >
                                                                                Full
                                                                                Video
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-narrow.html"
                                                                            >
                                                                                Narrow
                                                                            </a>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Sticky
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-sticky-shrink.html"
                                                                                    >
                                                                                        Sticky
                                                                                        Shrink
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-sticky-scroll-up.html"
                                                                                    >
                                                                                        Sticky
                                                                                        Scroll
                                                                                        Up
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-sticky-static.html"
                                                                                    >
                                                                                        Sticky
                                                                                        Static
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-sticky-change-logo.html"
                                                                                    >
                                                                                        Sticky
                                                                                        Change
                                                                                        Logo
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-sticky-reveal.html"
                                                                                    >
                                                                                        Sticky
                                                                                        Reveal
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Transparent
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-light.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-dark.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-light-bottom-border.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Light
                                                                                        +
                                                                                        Bottom
                                                                                        Border
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-dark-bottom-border.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Dark
                                                                                        +
                                                                                        Bottom
                                                                                        Border
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-bottom-slider.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Bottom
                                                                                        Slider
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-transparent-top-bar-extra-buttons.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Top
                                                                                        Bar
                                                                                        Extra
                                                                                        Buttons
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-semi-transparent-light.html"
                                                                                    >
                                                                                        Semi
                                                                                        Transparent
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-semi-transparent-dark.html"
                                                                                    >
                                                                                        Semi
                                                                                        Transparent
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-semi-transparent-bottom-slider.html"
                                                                                    >
                                                                                        Semi
                                                                                        Transparent
                                                                                        Bottom
                                                                                        Slider
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-semi-transparent-top-bar-borders.html"
                                                                                    >
                                                                                        Semi
                                                                                        Transparent
                                                                                        +
                                                                                        Top
                                                                                        Bar
                                                                                        +
                                                                                        Borders
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-borders.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        +
                                                                                        Borders
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-transparent-light.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        Transparent
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-transparent-dark.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        Transparent
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-semi-transparent-light.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        Semi
                                                                                        Transparent
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-semi-transparent-dark.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        Semi
                                                                                        Transparent
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-full-width-2-rows-extra-buttons.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                        2
                                                                                        Rows
                                                                                        +
                                                                                        Extra
                                                                                        Buttons
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Navbar
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-navbar.html"
                                                                                    >
                                                                                        Navbar
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-navbar-full.html"
                                                                                    >
                                                                                        Navbar
                                                                                        Full
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-navbar-pills.html"
                                                                                    >
                                                                                        Navbar
                                                                                        Pills
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-navbar-divisors.html"
                                                                                    >
                                                                                        Navbar
                                                                                        Divisors
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-navbar-icons-search.html"
                                                                                    >
                                                                                        Nav
                                                                                        Bar
                                                                                        +
                                                                                        Icons
                                                                                        +
                                                                                        Search
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Side
                                                                                Header
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Side
                                                                                        Header
                                                                                        Left
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-dropdown.html"
                                                                                            >
                                                                                                Dropdown
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-expand.html"
                                                                                            >
                                                                                                Expand
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-columns.html"
                                                                                            >
                                                                                                Columns
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-slide.html"
                                                                                            >
                                                                                                Slide
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-semi-transparent.html"
                                                                                            >
                                                                                                Semi
                                                                                                Transparent
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-left-dark.html"
                                                                                            >
                                                                                                Dark
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Side
                                                                                        Header
                                                                                        Right
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-dropdown.html"
                                                                                            >
                                                                                                Dropdown
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-expand.html"
                                                                                            >
                                                                                                Expand
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-columns.html"
                                                                                            >
                                                                                                Columns
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-slide.html"
                                                                                            >
                                                                                                Slide
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-semi-transparent.html"
                                                                                            >
                                                                                                Semi
                                                                                                Transparent
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-right-dark.html"
                                                                                            >
                                                                                                Dark
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Side
                                                                                        Header
                                                                                        Offcanvas
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-offcanvas-push.html"
                                                                                            >
                                                                                                Push
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-headers-side-header-offcanvas-slide.html"
                                                                                            >
                                                                                                Slide
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-side-header-narrow-bar.html"
                                                                                    >
                                                                                        Side
                                                                                        Header
                                                                                        Narrow
                                                                                        Bar
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-sign-in-sign-up.html"
                                                                            >
                                                                                Sign
                                                                                In
                                                                                /
                                                                                Sign
                                                                                Up
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-logged.html"
                                                                            >
                                                                                Logged
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-headers-mini-cart.html"
                                                                            >
                                                                                Mini
                                                                                Cart
                                                                            </a>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Search
                                                                                Styles
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-search-simple-input.html"
                                                                                    >
                                                                                        Simple
                                                                                        Input
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-search-simple-input-reveal.html"
                                                                                    >
                                                                                        Simple
                                                                                        Input
                                                                                        Reveal
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-search-dropdown.html"
                                                                                    >
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-search-big-input-hidden.html"
                                                                                    >
                                                                                        Big
                                                                                        Input
                                                                                        Hidden
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-search-full-screen.html"
                                                                                    >
                                                                                        Full
                                                                                        Screen
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Extra
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-extra-big-icon.html"
                                                                                    >
                                                                                        Big
                                                                                        Icon
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-extra-big-icons-top.html"
                                                                                    >
                                                                                        Big
                                                                                        Icons
                                                                                        Top
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-extra-button.html"
                                                                                    >
                                                                                        Button
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-headers-extra-background-color.html"
                                                                                    >
                                                                                        Background
                                                                                        Color
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Navigations
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Pills
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills.html"
                                                                                    >
                                                                                        Pills
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills-arrows.html"
                                                                                    >
                                                                                        Pills
                                                                                        +
                                                                                        Arrows
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills-dark-text.html"
                                                                                    >
                                                                                        Pills
                                                                                        Dark
                                                                                        Text
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills-color-dropdown.html"
                                                                                    >
                                                                                        Pills
                                                                                        Color
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills-square.html"
                                                                                    >
                                                                                        Pills
                                                                                        Square
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-pills-rounded.html"
                                                                                    >
                                                                                        Pills
                                                                                        Rounded
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Stripes
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-stripe.html"
                                                                                    >
                                                                                        Stripe
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-stripe-dark-text.html"
                                                                                    >
                                                                                        Stripe
                                                                                        Dark
                                                                                        Text
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-stripe-color-dropdown.html"
                                                                                    >
                                                                                        Stripe
                                                                                        Color
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Hover
                                                                                Effects
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-top-line.html"
                                                                                    >
                                                                                        Top
                                                                                        Line
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-top-line-animated.html"
                                                                                    >
                                                                                        Top
                                                                                        Line
                                                                                        Animated
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-top-line-color-dropdown.html"
                                                                                    >
                                                                                        Top
                                                                                        Line
                                                                                        Color
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-bottom-line.html"
                                                                                    >
                                                                                        Bottom
                                                                                        Line
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-bottom-line-animated.html"
                                                                                    >
                                                                                        Bottom
                                                                                        Line
                                                                                        Animated
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-slide.html"
                                                                                    >
                                                                                        Slide
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-sub-title.html"
                                                                                    >
                                                                                        Sub
                                                                                        Title
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hover-line-under-text.html"
                                                                                    >
                                                                                        Line
                                                                                        Under
                                                                                        Text
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Vertical
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-vertical-dropdown.html"
                                                                                    >
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-vertical-expand.html"
                                                                                    >
                                                                                        Expand
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-vertical-columns.html"
                                                                                    >
                                                                                        Columns
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-vertical-slide.html"
                                                                                    >
                                                                                        Slide
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Hamburguer
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hamburguer-sidebar.html"
                                                                                    >
                                                                                        Sidebar
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-hamburguer-overlay.html"
                                                                                    >
                                                                                        Overlay
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Dropdown
                                                                                Styles
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-dark.html"
                                                                                    >
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-light.html"
                                                                                    >
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-colors.html"
                                                                                    >
                                                                                        Colors
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-top-line.html"
                                                                                    >
                                                                                        Top
                                                                                        Line
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-square.html"
                                                                                    >
                                                                                        Square
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-arrow.html"
                                                                                    >
                                                                                        Arrow
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-arrow-center.html"
                                                                                    >
                                                                                        Arrow
                                                                                        Center
                                                                                        Dropdown
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-modern-light.html"
                                                                                    >
                                                                                        Modern
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-modern-dark.html"
                                                                                    >
                                                                                        Modern
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Dropdown
                                                                                Effects
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-no-effect.html"
                                                                                    >
                                                                                        No
                                                                                        Effect
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-opacity.html"
                                                                                    >
                                                                                        Opacity
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-move-to-top.html"
                                                                                    >
                                                                                        Move
                                                                                        To
                                                                                        Top
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-move-to-bottom.html"
                                                                                    >
                                                                                        Move
                                                                                        To
                                                                                        Bottom
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-move-to-right.html"
                                                                                    >
                                                                                        Move
                                                                                        To
                                                                                        Right
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-dropdowns-effect-move-to-left.html"
                                                                                    >
                                                                                        Move
                                                                                        To
                                                                                        Left
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Font
                                                                                Styles
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-font-small.html"
                                                                                    >
                                                                                        Small
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-font-medium.html"
                                                                                    >
                                                                                        Medium
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-font-large.html"
                                                                                    >
                                                                                        Large
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-font-alternative.html"
                                                                                    >
                                                                                        Alternative
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Icons
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-icons.html"
                                                                                    >
                                                                                        Icons
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-navigations-icons-float-icons.html"
                                                                                    >
                                                                                        Float
                                                                                        Icons
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-navigations-sub-title.html"
                                                                            >
                                                                                Sub
                                                                                Title
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-navigations-divisors.html"
                                                                            >
                                                                                Divisors
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-navigations-logo-between.html"
                                                                            >
                                                                                Logo
                                                                                Between
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-navigations-one-page.html"
                                                                            >
                                                                                One
                                                                                Page
                                                                                Nav
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-navigations-click-to-open.html"
                                                                            >
                                                                                Click
                                                                                To
                                                                                Open
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Page
                                                                        Headers
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-page-headers-overview.html"
                                                                            >
                                                                                Overview
                                                                            </a>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Classic
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-classic-small.html"
                                                                                    >
                                                                                        Small
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-classic-medium.html"
                                                                                    >
                                                                                        Medium
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-classic-large.html"
                                                                                    >
                                                                                        Large
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Modern
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-modern-small.html"
                                                                                    >
                                                                                        Small
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-modern-medium.html"
                                                                                    >
                                                                                        Medium
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-modern-large.html"
                                                                                    >
                                                                                        Large
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Colors
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-primary.html"
                                                                                    >
                                                                                        Primary
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-secondary.html"
                                                                                    >
                                                                                        Secondary
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-tertiary.html"
                                                                                    >
                                                                                        Tertiary
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-quaternary.html"
                                                                                    >
                                                                                        Quaternary
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-light.html"
                                                                                    >
                                                                                        Light
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-colors-dark.html"
                                                                                    >
                                                                                        Dark
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Title
                                                                                Position
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Left
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-left-small.html"
                                                                                            >
                                                                                                Small
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-left-medium.html"
                                                                                            >
                                                                                                Medium
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-left-large.html"
                                                                                            >
                                                                                                Large
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Right
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-right-small.html"
                                                                                            >
                                                                                                Small
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-right-medium.html"
                                                                                            >
                                                                                                Medium
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-right-large.html"
                                                                                            >
                                                                                                Large
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Center
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-center-small.html"
                                                                                            >
                                                                                                Small
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-center-medium.html"
                                                                                            >
                                                                                                Medium
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-title-position-center-large.html"
                                                                                            >
                                                                                                Large
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Background
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-fixed.html"
                                                                                    >
                                                                                        Fixed
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-parallax.html"
                                                                                    >
                                                                                        Parallax
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-video.html"
                                                                                    >
                                                                                        Video
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-transparent-header.html"
                                                                                    >
                                                                                        Transparent
                                                                                        Header
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-pattern.html"
                                                                                    >
                                                                                        Pattern
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-overlay.html"
                                                                                    >
                                                                                        Overlay
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-background-clean.html"
                                                                                    >
                                                                                        Clean
                                                                                        (No
                                                                                        Background)
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Extra
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Breadcrumb
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-extra-breadcrumb-outside.html"
                                                                                            >
                                                                                                Outside
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-page-headers-extra-breadcrumb-dark.html"
                                                                                            >
                                                                                                Dark
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-extra-scroll-to-content.html"
                                                                                    >
                                                                                        Scroll
                                                                                        to
                                                                                        Content
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-extra-full-width.html"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-extra-product.html"
                                                                                    >
                                                                                        Product
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-page-headers-extra-mouse-hover-split.html"
                                                                                    >
                                                                                        Mouse
                                                                                        Hover
                                                                                        Split
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Footers
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-footers-overview.html"
                                                                            >
                                                                                Overview
                                                                            </a>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Classic
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-classic.html#footer"
                                                                                    >
                                                                                        Classic
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-classic-advanced.html#footer"
                                                                                    >
                                                                                        Advanced
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-classic-compact.html#footer"
                                                                                    >
                                                                                        Compact
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-classic-simple.html#footer"
                                                                                    >
                                                                                        Simple
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-classic-locations.html#footer"
                                                                                    >
                                                                                        Locations
                                                                                    </a>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Copyright
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-copyright-light.html#footer"
                                                                                            >
                                                                                                Light
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-copyright-dark.html#footer"
                                                                                            >
                                                                                                Dark
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-copyright-social-icons.html#footer"
                                                                                            >
                                                                                                Social
                                                                                                Icons
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Colors
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-primary.html#footer"
                                                                                            >
                                                                                                Primary
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-secondary.html#footer"
                                                                                            >
                                                                                                Secondary
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-tertiary.html#footer"
                                                                                            >
                                                                                                Tertiary
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-quaternary.html#footer			"
                                                                                            >
                                                                                                Quaternary
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-light.html#footer"
                                                                                            >
                                                                                                Light
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-classic-colors-light-simple.html#footer"
                                                                                            >
                                                                                                Light
                                                                                                Simple
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Modern
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-modern.html#footer"
                                                                                    >
                                                                                        Modern
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-modern-font-style-alternative.html#footer"
                                                                                    >
                                                                                        Font
                                                                                        Style
                                                                                        Alternative
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-modern-clean.html#footer"
                                                                                    >
                                                                                        Clean
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-modern-useful-links.html#footer"
                                                                                    >
                                                                                        Useful
                                                                                        Links
                                                                                    </a>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Background
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-modern-background-image-simple.html#footer"
                                                                                            >
                                                                                                Image
                                                                                                Simple
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-modern-background-image-advanced.html#footer"
                                                                                            >
                                                                                                Image
                                                                                                Advanced
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-modern-background-video-simple.html#footer"
                                                                                            >
                                                                                                Video
                                                                                                Simple
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Call
                                                                                        to
                                                                                        Action
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-modern-call-to-action-button.html#footer"
                                                                                            >
                                                                                                Button
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-modern-call-to-action-simple.html#footer"
                                                                                            >
                                                                                                Simple
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Blog
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-blog-classic.html#footer"
                                                                                    >
                                                                                        Blog
                                                                                        Classic
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                eCommerce
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-ecommerce-classic.html#footer"
                                                                                    >
                                                                                        eCommerce
                                                                                        Classic
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Contact
                                                                                Form
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-contact-form-classic.html#footer"
                                                                                    >
                                                                                        Classic
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-contact-form-above-the-map.html#footer"
                                                                                    >
                                                                                        Above
                                                                                        the
                                                                                        Map
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-contact-form-center.html#footer"
                                                                                    >
                                                                                        Center
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-contact-form-columns.html#footer"
                                                                                    >
                                                                                        Columns
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Map
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-map-hidden.html#footer"
                                                                                    >
                                                                                        Hidden
                                                                                        Map
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-map-full-width.html#footer"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                    </a>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                        <li className="dropdown-submenu">
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="#"
                                                                            >
                                                                                Extra
                                                                            </a>
                                                                            <ul className="dropdown-menu">
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Simple
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-extra-top-social-icons.html#footer"
                                                                                            >
                                                                                                Top
                                                                                                Social
                                                                                                Icons
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-extra-big-icons.html#footer"
                                                                                            >
                                                                                                Big
                                                                                                Icons
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-extra-recent-work.html#footer"
                                                                                    >
                                                                                        Recent
                                                                                        Work
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-extra-reveal.html#footeranchor"
                                                                                    >
                                                                                        Reveal
                                                                                    </a>
                                                                                </li>
                                                                                <li>
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="feature-footers-extra-instagram.html#footer"
                                                                                    >
                                                                                        Instagram
                                                                                    </a>
                                                                                </li>
                                                                                <li className="dropdown-submenu">
                                                                                    <a
                                                                                        className="dropdown-item"
                                                                                        to="#"
                                                                                    >
                                                                                        Full
                                                                                        Width
                                                                                    </a>
                                                                                    <ul className="dropdown-menu">
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-extra-full-width-light.html#footer"
                                                                                            >
                                                                                                Simple
                                                                                                Light
                                                                                            </a>
                                                                                        </li>
                                                                                        <li>
                                                                                            <a
                                                                                                className="dropdown-item"
                                                                                                to="feature-footers-extra-full-width-dark.html#footer"
                                                                                            >
                                                                                                Simple
                                                                                                Dark
                                                                                            </a>
                                                                                        </li>
                                                                                    </ul>
                                                                                </li>
                                                                            </ul>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Admin
                                                                        Extension{" "}
                                                                        <span className="tip tip-dark">
                                                                            hot
                                                                        </span>
                                                                        <em className="not-included">
                                                                            (Not
                                                                            Included)
                                                                        </em>
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-forms-basic.html"
                                                                            >
                                                                                Forms
                                                                                Basic
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-forms-advanced.html"
                                                                            >
                                                                                Forms
                                                                                Advanced
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-tables-advanced.html"
                                                                            >
                                                                                Tables
                                                                                Advanced
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-tables-responsive.html"
                                                                            >
                                                                                Tables
                                                                                Responsive
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-tables-editable.html"
                                                                            >
                                                                                Tables
                                                                                Editable
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-tables-ajax.html"
                                                                            >
                                                                                Tables
                                                                                Ajax
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-admin-charts.html"
                                                                            >
                                                                                Charts
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Sliders
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-slider-revolution.html"
                                                                            >
                                                                                Revolution
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="index-slider-owl.html"
                                                                            >
                                                                                Owl
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Layout
                                                                        Options
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-layout-boxed.html"
                                                                            >
                                                                                Boxed
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-layout-dark.html"
                                                                            >
                                                                                Dark
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-layout-rtl.html"
                                                                            >
                                                                                RTL
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Extra
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-cursor-effect.html"
                                                                            >
                                                                                Cursor
                                                                                Effect
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-grid-system.html"
                                                                            >
                                                                                Grid
                                                                                System
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-reading-progress.html"
                                                                            >
                                                                                Reading
                                                                                Progress
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-lazy-load.html"
                                                                            >
                                                                                Lazy
                                                                                Load
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-page-loading.html"
                                                                            >
                                                                                Page
                                                                                Loading
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-page-transition.html"
                                                                            >
                                                                                Page
                                                                                Transition
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-side-panel.html"
                                                                            >
                                                                                Side
                                                                                Panel
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-horizontal-scroll.html"
                                                                            >
                                                                                Horizontal
                                                                                Scroll
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="feature-locomotive-scroll.html"
                                                                            >
                                                                                Locomotive
                                                                                Scroll
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="feature-gdpr.html"
                                                                    >
                                                                        GDPR
                                                                    </a>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="#"
                                                            >
                                                                Pages
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Contact
                                                                        Us
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="contact-us-advanced.php"
                                                                            >
                                                                                Contact
                                                                                Us
                                                                                -
                                                                                Advanced
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="contact-us.html"
                                                                            >
                                                                                Contact
                                                                                Us
                                                                                -
                                                                                Basic
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="contact-us-recaptcha.html"
                                                                            >
                                                                                Contact
                                                                                Us
                                                                                -
                                                                                Recaptcha
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        About Us
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="about-us-advanced.html"
                                                                            >
                                                                                About
                                                                                Us
                                                                                -
                                                                                Advanced
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="about-us.html"
                                                                            >
                                                                                About
                                                                                Us
                                                                                -
                                                                                Basic
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="about-me.html"
                                                                            >
                                                                                About
                                                                                Me
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Layouts
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-left-sidebar.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-right-sidebar.html"
                                                                            >
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-left-and-right-sidebars.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebars
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-sticky-sidebar.html"
                                                                            >
                                                                                Sticky
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-secondary-navbar.html"
                                                                            >
                                                                                Secondary
                                                                                Navbar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Extra
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-404.html"
                                                                            >
                                                                                404
                                                                                Error
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-500.html"
                                                                            >
                                                                                500
                                                                                Error
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-coming-soon.html"
                                                                            >
                                                                                Coming
                                                                                Soon
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-maintenance-mode.html"
                                                                            >
                                                                                Maintenance
                                                                                Mode
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-search-results.html"
                                                                            >
                                                                                Search
                                                                                Results
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="sitemap.html"
                                                                            >
                                                                                Sitemap
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Team
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-team-advanced.html"
                                                                            >
                                                                                Team
                                                                                -
                                                                                Advanced
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-team.html"
                                                                            >
                                                                                Team
                                                                                -
                                                                                Basic
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Services
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-services.html"
                                                                            >
                                                                                Services
                                                                                -
                                                                                Version
                                                                                1
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-services-2.html"
                                                                            >
                                                                                Services
                                                                                -
                                                                                Version
                                                                                2
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="page-services-3.html"
                                                                            >
                                                                                Services
                                                                                -
                                                                                Version
                                                                                3
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="page-careers.html"
                                                                    >
                                                                        Careers
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="page-faq.html"
                                                                    >
                                                                        FAQ
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="page-login.html"
                                                                    >
                                                                        Login /
                                                                        Register
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="page-user-profile.html"
                                                                    >
                                                                        User
                                                                        Profile
                                                                    </a>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="#"
                                                            >
                                                                Portfolio
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Single
                                                                        Project
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-wide-slider.html"
                                                                            >
                                                                                Wide
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-small-slider.html"
                                                                            >
                                                                                Small
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-full-width-slider.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                                Slider
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-gallery.html"
                                                                            >
                                                                                Gallery
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-carousel.html"
                                                                            >
                                                                                Carousel
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-medias.html"
                                                                            >
                                                                                Medias
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-full-width-video.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                                Video
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-masonry-images.html"
                                                                            >
                                                                                Masonry
                                                                                Images
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-left-sidebar.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-right-sidebar.html"
                                                                            >
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-left-and-right-sidebars.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebars
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-sticky-sidebar.html"
                                                                            >
                                                                                Sticky
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-single-extended.html"
                                                                            >
                                                                                Extended
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Grid
                                                                        Layouts
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-1-column.html"
                                                                            >
                                                                                1
                                                                                Column
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-2-columns.html"
                                                                            >
                                                                                2
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-3-columns.html"
                                                                            >
                                                                                3
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-4-columns.html"
                                                                            >
                                                                                4
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-5-columns.html"
                                                                            >
                                                                                5
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-6-columns.html"
                                                                            >
                                                                                6
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-no-margins.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-full-width-no-margins.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                                No
                                                                                Margins
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-grid-1-column-title-and-description.html"
                                                                            >
                                                                                Title
                                                                                and
                                                                                Description
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Masonry
                                                                        Layouts
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-2-columns.html"
                                                                            >
                                                                                2
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-3-columns.html"
                                                                            >
                                                                                3
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-4-columns.html"
                                                                            >
                                                                                4
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-5-columns.html"
                                                                            >
                                                                                5
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-6-columns.html"
                                                                            >
                                                                                6
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-no-margins.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-masonry-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Sidebar
                                                                        Layouts
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebars
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-sidebar-sticky.html"
                                                                            >
                                                                                Sticky
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Ajax
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-ajax-page.html"
                                                                            >
                                                                                Ajax
                                                                                on
                                                                                Page
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-ajax-modal.html"
                                                                            >
                                                                                Ajax
                                                                                on
                                                                                Modal
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Extra
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-timeline.html"
                                                                            >
                                                                                Timeline
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-lightbox.html"
                                                                            >
                                                                                Lightbox
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-load-more.html"
                                                                            >
                                                                                Load
                                                                                More
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-infinite-scroll.html"
                                                                            >
                                                                                Infinite
                                                                                Scroll
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-lazy-load-masonry.html"
                                                                            >
                                                                                Lazy
                                                                                Load
                                                                                Masonry
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-pagination.html"
                                                                            >
                                                                                Pagination
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="portfolio-extra-combination-filters.html"
                                                                            >
                                                                                Combination
                                                                                Filters
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle"
                                                                to="#"
                                                            >
                                                                Blog
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Large
                                                                        Image
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-large-image-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-large-image-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-large-image-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-large-image-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Medium
                                                                        Image
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-medium-image-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-medium-image-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Grid
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-4-columns.html"
                                                                            >
                                                                                4
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-3-columns.html"
                                                                            >
                                                                                3
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-no-margins.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-no-margins-full-width.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-grid-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Masonry
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-4-columns.html"
                                                                            >
                                                                                4
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-3-columns.html"
                                                                            >
                                                                                3
                                                                                Columns
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-no-margins.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-no-margins-full-width.html"
                                                                            >
                                                                                No
                                                                                Margins
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-masonry-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Timeline
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-timeline.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-timeline-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-timeline-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Single
                                                                        Post
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-slider-gallery.html"
                                                                            >
                                                                                Slider
                                                                                Gallery
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-image-gallery.html"
                                                                            >
                                                                                Image
                                                                                Gallery
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-embedded-video.html"
                                                                            >
                                                                                Embedded
                                                                                Video
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-html5-video.html"
                                                                            >
                                                                                HTML5
                                                                                Video
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-blockquote.html"
                                                                            >
                                                                                Blockquote
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-link.html"
                                                                            >
                                                                                Link
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-embedded-audio.html"
                                                                            >
                                                                                Embedded
                                                                                Audio
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-small-image.html"
                                                                            >
                                                                                Small
                                                                                Image
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Post
                                                                        Comments
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post.html#comments"
                                                                            >
                                                                                Default
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-comments-facebook.html#comments"
                                                                            >
                                                                                Facebook
                                                                                Comments
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="blog-post-comments-disqus.html#comments"
                                                                            >
                                                                                Disqus
                                                                                Comments
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                className="dropdown-item dropdown-toggle active"
                                                                to="#"
                                                            >
                                                                Shop
                                                            </a>
                                                            <ul className="dropdown-menu">
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        Single
                                                                        Product
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-product-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-product-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-product-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-product-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="shop-4-columns.html"
                                                                    >
                                                                        4
                                                                        Columns
                                                                    </a>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        3
                                                                        Columns
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-3-columns-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-3-columns-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-3-columns-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        2
                                                                        Columns
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-2-columns-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-2-columns-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-2-columns-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-2-columns-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li className="dropdown-submenu">
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="#"
                                                                    >
                                                                        1 Column
                                                                    </a>
                                                                    <ul className="dropdown-menu">
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-1-column-full-width.html"
                                                                            >
                                                                                Full
                                                                                Width
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-1-column-sidebar-left.html"
                                                                            >
                                                                                Left
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-1-column-sidebar-right.html"
                                                                            >
                                                                                Right
                                                                                Sidebar{" "}
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a
                                                                                className="dropdown-item"
                                                                                to="shop-1-column-sidebar-left-and-right.html"
                                                                            >
                                                                                Left
                                                                                and
                                                                                Right
                                                                                Sidebar
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="shop-cart.html"
                                                                    >
                                                                        Cart
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="shop-login.html"
                                                                    >
                                                                        Login
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="shop-checkout.html"
                                                                    >
                                                                        Checkout
                                                                    </a>
                                                                </li>
                                                                <li>
                                                                    <a
                                                                        className="dropdown-item"
                                                                        to="shop-order-complete.html"
                                                                    >
                                                                        Order
                                                                        Complete
                                                                    </a>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                        <li className="dropdown ms-lg-auto">
                                                            <a
                                                                to="#"
                                                                className="dropdown-item"
                                                            >
                                                                Outlet
                                                            </a>
                                                        </li>
                                                        <li className="dropdown">
                                                            <a
                                                                to="#"
                                                                className="dropdown-item"
                                                            >
                                                                Buy Porto!
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </nav>
                                            </div>
                                            <button
                                                className="btn header-btn-collapse-nav"
                                                data-bs-toggle="collapse"
                                                data-bs-target=".header-nav-main nav"
                                            >
                                                <i className="fas fa-bars" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <div role="main" className="main shop pt-4">
                <div className="container">
                    <div className="masonry-loader masonry-loader-showing">
                        <div
                            className="row products product-thumb-info-list"
                            data-plugin-masonry=""
                            data-plugin-options="{'layoutMode': 'fitRows'}"
                        >
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="product-thumb-info-badges-wrapper">
                                            <span className="badge badge-ecommerce badge-success">
                                                NEW
                                            </span>
                                        </div>
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-1.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                electronics
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Photo Camera
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $69,00
                                        </span>
                                        <span className="amount">$59,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="product-thumb-info-badges-wrapper">
                                            <span className="badge badge-ecommerce badge-success">
                                                NEW
                                            </span>
                                            <span className="badge badge-ecommerce badge-danger">
                                                27% OFF
                                            </span>
                                        </div>
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image product-thumb-info-image-effect">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-7.jpg"
                                                />
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-7-2.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                accessories
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Porto Headphone
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $199,00
                                        </span>
                                        <span className="amount">$99,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-2.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                sports
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Golf Bag
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $29,00
                                        </span>
                                        <span className="amount">$19,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="product-thumb-info-badges-wrapper">
                                            <span className="badge badge-ecommerce badge-danger">
                                                27% OFF
                                            </span>
                                        </div>
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <div className="countdown-offer-wrapper">
                                            <div
                                                className="text-color-light negative-ls-05 text-2"
                                                data-plugin-countdown=""
                                                data-plugin-options="{'textDay': 'DAYS', 'textHour': 'HRS', 'textMin': 'MIN', 'textSec': 'SEC', 'date': '2024/01/01 12:00:00', 'numberClass': 'text-color-light', 'wrapperClass': 'text-color-light', 'insertHTMLbefore': '<span>OFFER ENDS IN </span>', 'textDay': 'DAYS', 'textHour': ':', 'textMin': ':', 'textSec': '', 'uppercase': true}"
                                            />
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-3.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                sports
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Workout
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $40,00
                                        </span>
                                        <span className="amount">$30,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-4.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                accessories
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Luxury Bag
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $99,00
                                        </span>
                                        <span className="amount">$79,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-5.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                accessories
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Styled Bag
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $199,00
                                        </span>
                                        <span className="amount">$119,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-6.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                hat
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Blue Hat
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $299,00
                                        </span>
                                        <span className="amount">$289,00</span>
                                    </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="product mb-0">
                                    <div className="product-thumb-info border-0 mb-3">
                                        <div className="addtocart-btn-wrapper">
                                            <a
                                                to="shop-cart.html"
                                                className="text-decoration-none addtocart-btn"
                                                title="Add to Cart"
                                            >
                                                <i className="icons icon-bag" />
                                            </a>
                                        </div>
                                        <a
                                            to="ajax/shop-product-quick-view.html"
                                            className="quick-view text-uppercase font-weight-semibold text-2"
                                        >
                                            QUICK VIEW
                                        </a>
                                        <a to="shop-product-sidebar-left.html">
                                            <div className="product-thumb-info-image">
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="%PUBLIC_URL%/design/img/products/product-grey-8.jpg"
                                                />
                                            </div>
                                        </a>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div>
                                            <a
                                                to="#"
                                                className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                            >
                                                accessories
                                            </a>
                                            <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                                <a
                                                    to="shop-product-sidebar-right.html"
                                                    className="text-color-dark text-color-hover-primary"
                                                >
                                                    Adventurer Bag
                                                </a>
                                            </h3>
                                        </div>
                                        <a
                                            to="#"
                                            className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                        >
                                            <i className="far fa-heart" />
                                        </a>
                                    </div>
                                    <div title="Rated 5 out of 5">
                                        <input
                                            type="text"
                                            className="d-none"
                                            defaultValue={5}
                                            title=""
                                            data-plugin-star-rating=""
                                            data-plugin-options="{'displayOnly': true, 'color': 'default', 'size':'xs'}"
                                        />
                                    </div>
                                    <p className="price text-5 mb-3">
                                        <span className="sale text-color-dark font-weight-semi-bold">
                                            $99,00
                                        </span>
                                        <span className="amount">$79,00</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row mt-4">
                            <div className="col">
                                <ul className="pagination float-end">
                                    <li className="page-item">
                                        <a className="page-link" to="#">
                                            <i className="fas fa-angle-left" />
                                        </a>
                                    </li>
                                    <li className="page-item active">
                                        <a className="page-link" to="#">
                                            1
                                        </a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link" to="#">
                                            2
                                        </a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link" to="#">
                                            3
                                        </a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link" to="#">
                                            <i className="fas fa-angle-right" />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <footer id="footer" className="footer-texts-more-lighten">
                <div className="container">
                    <div className="row py-4 my-5">
                        <div className="col-md-6 col-lg-3 mb-5 mb-lg-0">
                            <h5 className="text-4 text-color-light mb-3">
                                CONTACT INFO
                            </h5>
                            <ul className="list list-unstyled">
                                <li className="pb-1 mb-2">
                                    <span className="d-block font-weight-normal line-height-1 text-color-light">
                                        ADDRESS
                                    </span>
                                    1234 Street Name, City, State, USA
                                </li>
                                <li className="pb-1 mb-2">
                                    <span className="d-block font-weight-normal line-height-1 text-color-light">
                                        PHONE
                                    </span>
                                    <a to="tel:+1234567890">
                                        Toll Free (123) 456-7890
                                    </a>
                                </li>
                                <li className="pb-1 mb-2">
                                    <span className="d-block font-weight-normal line-height-1 text-color-light">
                                        EMAIL
                                    </span>
                                    <a to="mailto:mail@example.com">
                                        mail@example.com
                                    </a>
                                </li>
                                <li className="pb-1 mb-2">
                                    <span className="d-block font-weight-normal line-height-1 text-color-light">
                                        WORKING DAYS/HOURS{" "}
                                    </span>
                                    Mon - Sun / 9:00AM - 8:00PM
                                </li>
                            </ul>
                            <ul className="social-icons social-icons-clean-with-border social-icons-medium">
                                <li className="social-icons-instagram">
                                    <a
                                        to="http://www.instagram.com/"
                                        className="no-footer-css"
                                        target="_blank"
                                        title="Instagram"
                                    >
                                        <i className="fab fa-instagram" />
                                    </a>
                                </li>
                                <li className="social-icons-twitter mx-2">
                                    <a
                                        to="http://www.twitter.com/"
                                        className="no-footer-css"
                                        target="_blank"
                                        title="Twitter"
                                    >
                                        <i className="fab fa-twitter" />
                                    </a>
                                </li>
                                <li className="social-icons-facebook">
                                    <a
                                        to="http://www.facebook.com/"
                                        className="no-footer-css"
                                        target="_blank"
                                        title="Facebook"
                                    >
                                        <i className="fab fa-facebook-f" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-3 mb-5 mb-lg-0">
                            <h5 className="text-4 text-color-light mb-3">
                                CUSTOMER SERVICE
                            </h5>
                            <ul className="list list-unstyled mb-0">
                                <li className="mb-0">
                                    <a to="contact-us-1.html">
                                        Help &amp; FAQs
                                    </a>
                                </li>
                                <li className="mb-0">
                                    <a to="services.html">Order Tracking</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">Shipping &amp; Delivery</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">Orders History</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">Advanced Search</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">Login</a>
                                </li>
                                <li className="mb-0">
                                    <a to="about-us-1.html">Careers</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">About Us</a>
                                </li>
                                <li className="mb-0">
                                    <a to="#">Corporate Sales</a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-3 mb-5 mb-md-0">
                            <h5 className="text-4 text-color-light mb-3">
                                POPULAR TAGS
                            </h5>
                            <ul className="list list-unstyled list-inline mb-0">
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        jeans
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        shoes
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        bag
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        jeasn
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        classic
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        black
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        bag
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        white
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        bag
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        bag
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        shoes
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        bag
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        jeans
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        shoes
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        white
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        black
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        white
                                    </a>
                                </li>
                                <li className="list-inline-item">
                                    <a
                                        to="#"
                                        className="badge badge-dark rounded border border-color-light-3 font-weight-normal text-2 p-2"
                                    >
                                        shoes
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <h5 className="text-4 text-color-light mb-3">
                                SUBSCRIBE NEWSLETTER
                            </h5>
                            <p className="mb-2">
                                Get all the latest information on events, sales
                                and offers. Sign up for newsletter:
                            </p>
                            <div
                                className="alert alert-success d-none"
                                id="newsletterSuccess"
                            >
                                <strong>Success!</strong> You've been added to
                                our email list.
                            </div>
                            <div
                                className="alert alert-danger d-none"
                                id="newsletterError"
                            />
                            <form
                                id="newsletterForm"
                                className="form-style-5 opacity-10"
                                action="php/newsletter-subscribe.php"
                                method="POST"
                            >
                                <div className="row">
                                    <div className="form-group col">
                                        <input
                                            className="form-control"
                                            placeholder="Email Address"
                                            name="newsletterEmail"
                                            id="newsletterEmail"
                                            type="text"
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="form-group col">
                                        <button
                                            className="btn btn-primary btn-rounded btn-px-4 btn-py-2 font-weight-bold"
                                            type="submit"
                                        >
                                            SUBSCRIBE
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="footer-copyright footer-copyright-style-2 pt-4 pb-5">
                        <div className="row align-items-center justify-content-md-between">
                            <div className="col-12 col-md-auto text-center text-md-start mb-2 mb-md-0">
                                <p className="mb-0">
                                    Porto Template © 2023. All Rights Reserved
                                </p>
                            </div>
                            <div className="col-12 col-md-auto">
                                <div className="payment-cc justify-content-center justify-content-md-end">
                                    <i className="fab fa-cc-visa" />
                                    <i className="fab fa-cc-paypal" />
                                    <i className="fab fa-cc-stripe" />
                                    <i className="fab fa-cc-mastercard" />
                                    <i className="fab fa-cc-apple-pay" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
