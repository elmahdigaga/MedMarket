import React from "react";
import { Link, withRouter } from "react-router-dom";

import Breadcrumb from "../core/Breadcrumb";

const Home = () => {
    return (
        <>
            <Breadcrumb title="PRODUCTS" currentPath="" />

            <section className="section-b-space ratio_asos">
                <div className="collection-wrapper">
                    <div className="container">
                        <div className="row">
                            <div className="collection-content col">
                                <div className="page-main-content">
                                    <div className="row">
                                        <div className="col-sm-12">
                                            <div className="collection-product-wrapper">
                                                <div className="product-top-filter">
                                                    <div className="container-fluid p-0">
                                                        <div className="row">
                                                            <div className="col-12">
                                                                <div className="product-filter-content">
                                                                    <div className="search-count">
                                                                        <h5 className="filter-bottom-title">
                                                                            filter-panel
                                                                        </h5>
                                                                    </div>
                                                                    <div className="collection-view">
                                                                        <ul>
                                                                            <li>
                                                                                <i className="fa fa-th grid-layout-view" />
                                                                            </li>
                                                                            <li>
                                                                                <i className="fa fa-list-ul list-layout-view" />
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                    <div className="collection-grid-view">
                                                                        <ul>
                                                                            <li>
                                                                                <img
                                                                                    src="assets/images/icon/2.png"
                                                                                    alt=""
                                                                                    className="product-2-layout-view"
                                                                                />
                                                                            </li>
                                                                            <li>
                                                                                <img
                                                                                    src="assets/images/icon/3.png"
                                                                                    alt=""
                                                                                    className="product-3-layout-view"
                                                                                />
                                                                            </li>
                                                                            <li>
                                                                                <img
                                                                                    src="assets/images/icon/4.png"
                                                                                    alt=""
                                                                                    className="product-4-layout-view"
                                                                                />
                                                                            </li>
                                                                            <li>
                                                                                <img
                                                                                    src="assets/images/icon/6.png"
                                                                                    alt=""
                                                                                    className="product-6-layout-view"
                                                                                />
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                    <div className="product-page-per-view">
                                                                        <select>
                                                                            <option value="High to low">
                                                                                24
                                                                                Products
                                                                                Par
                                                                                Page
                                                                            </option>
                                                                            <option value="Low to High">
                                                                                50
                                                                                Products
                                                                                Par
                                                                                Page
                                                                            </option>
                                                                            <option value="Low to High">
                                                                                100
                                                                                Products
                                                                                Par
                                                                                Page
                                                                            </option>
                                                                        </select>
                                                                    </div>
                                                                    <div className="product-page-filter">
                                                                        <select>
                                                                            <option value="High to low">
                                                                                Sorting
                                                                                items
                                                                            </option>
                                                                            <option value="Low to High">
                                                                                50
                                                                                Products
                                                                            </option>
                                                                            <option value="Low to High">
                                                                                100
                                                                                Products
                                                                            </option>
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                                <div className="collection-filter container-fluid top-filter filter-bottom-content">
                                                                    {/* side-bar colleps block stat */}
                                                                    <div className="collection-filter-block row m-0">
                                                                        {/* brand filter start */}
                                                                        <div className="collection-mobile-back col-12">
                                                                            <span className="filter-back">
                                                                                <i
                                                                                    className="fa fa-angle-left"
                                                                                    aria-hidden="true"
                                                                                />{" "}
                                                                                back
                                                                            </span>
                                                                        </div>
                                                                        <div className="collection-collapse-block open col-lg-3">
                                                                            <h3 className="collapse-block-title">
                                                                                brand
                                                                            </h3>
                                                                            <div className="collection-collapse-block-content">
                                                                                <div className="collection-brand-filter">
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="zara"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="zara"
                                                                                        >
                                                                                            zara
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="vera-moda"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="vera-moda"
                                                                                        >
                                                                                            vera-moda
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="forever-21"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="forever-21"
                                                                                        >
                                                                                            forever-21
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="roadster"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="roadster"
                                                                                        >
                                                                                            roadster
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="only"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="only"
                                                                                        >
                                                                                            only
                                                                                        </label>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        {/* color filter start here */}
                                                                        <div className="collection-collapse-block open col-lg-3">
                                                                            <h3 className="collapse-block-title">
                                                                                colors
                                                                            </h3>
                                                                            <div className="collection-collapse-block-content">
                                                                                <div className="color-w-name">
                                                                                    <ul className="row">
                                                                                        <li className="active col-12">
                                                                                            <span className="color-1" />
                                                                                            white
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-2" />
                                                                                            grey
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-3" />
                                                                                            red
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-4" />
                                                                                            purple
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-5" />
                                                                                            blue
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-6" />
                                                                                            yellow
                                                                                        </li>
                                                                                        <li className="col-12">
                                                                                            <span className="color-7" />
                                                                                            green
                                                                                        </li>
                                                                                    </ul>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        {/* size filter start here */}
                                                                        <div className="collection-collapse-block border-0 open col-lg-3">
                                                                            <h3 className="collapse-block-title">
                                                                                size
                                                                            </h3>
                                                                            <div className="collection-collapse-block-content">
                                                                                <div className="collection-brand-filter">
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="hundred"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="hundred"
                                                                                        >
                                                                                            s
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="twohundred"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="twohundred"
                                                                                        >
                                                                                            m
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="threehundred"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="threehundred"
                                                                                        >
                                                                                            l
                                                                                        </label>
                                                                                    </div>
                                                                                    <div className="form-check collection-filter-checkbox">
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            className="form-check-input"
                                                                                            id="fourhundred"
                                                                                        />
                                                                                        <label
                                                                                            className="form-check-label"
                                                                                            htmlFor="fourhundred"
                                                                                        >
                                                                                            xl
                                                                                        </label>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        {/* price filter start here */}
                                                                        <div className="collection-collapse-block border-0 open col-lg-3">
                                                                            <h3 className="collapse-block-title">
                                                                                price
                                                                            </h3>
                                                                            <div className="collection-collapse-block-content">
                                                                                <div className="wrapper mt-3">
                                                                                    <div className="range-slider">
                                                                                        <input
                                                                                            type="text"
                                                                                            className="js-range-slider"
                                                                                            defaultValue=""
                                                                                        />
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="col-12">
                                                                            <div className="text-end button_bottom">
                                                                                <Link
                                                                                    to="javascript:void(0)"
                                                                                    className="btn btn-solid btn-xs me-2"
                                                                                >
                                                                                    apply
                                                                                </Link>
                                                                                <Link
                                                                                    to="javascript:void(0)"
                                                                                    className="btn btn-solid btn-xs close-filter-bottom"
                                                                                >
                                                                                    close
                                                                                    filter
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    {/* silde-bar colleps block end here */}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="product-wrapper-grid">
                                                    <div className="row margin-res">
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/35.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/36.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div>
                                                                        <div className="rating">
                                                                            <i className="fa fa-star" />{" "}
                                                                            <i className="fa fa-star" />{" "}
                                                                            <i className="fa fa-star" />{" "}
                                                                            <i className="fa fa-star" />{" "}
                                                                            <i className="fa fa-star" />
                                                                        </div>
                                                                        <Link to="product-page(no-sidebar).html">
                                                                            <h6>
                                                                                Slim
                                                                                Fit
                                                                                Cotton
                                                                                Shirt
                                                                            </h6>
                                                                        </Link>
                                                                        <p>
                                                                            Lorem
                                                                            Ipsum
                                                                            is
                                                                            simply
                                                                            dummy
                                                                            text
                                                                            of
                                                                            the
                                                                            printing
                                                                            and
                                                                            typesetting
                                                                            industry.
                                                                            Lorem
                                                                            Ipsum
                                                                            has
                                                                            been
                                                                            the
                                                                            industry's
                                                                            standard
                                                                            dummy
                                                                            text
                                                                            ever
                                                                            since
                                                                            the
                                                                            1500s,
                                                                            when
                                                                            an
                                                                            unknown
                                                                            printer
                                                                            took
                                                                            a
                                                                            galley
                                                                            of
                                                                            type
                                                                            and
                                                                            scrambled
                                                                            it
                                                                            to
                                                                            make
                                                                            a
                                                                            type
                                                                            specimen
                                                                            book
                                                                        </p>
                                                                        <h4>
                                                                            $500.00
                                                                        </h4>
                                                                        <ul className="color-variant">
                                                                            <li className="bg-light0" />
                                                                            <li className="bg-light1" />
                                                                            <li className="bg-light2" />
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/27.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/28.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/1.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/2.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/33.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/34.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/27.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/28.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/35.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/36.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/27.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/28.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/1.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/2.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/27.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/28.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/1.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/2.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/33.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/34.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-xl-3 col-6 col-grid-box">
                                                            <div className="product-box">
                                                                <div className="img-wrapper">
                                                                    <div className="front">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/1.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="back">
                                                                        <Link to="#">
                                                                            <img
                                                                                src="assets/images/pro3/2.jpg"
                                                                                className="img-fluid blur-up lazyload bg-img"
                                                                                alt=""
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="cart-info cart-wrap">
                                                                        <button
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#addtocart"
                                                                            title="Add to cart"
                                                                        >
                                                                            <i className="ti-shopping-cart" />
                                                                        </button>{" "}
                                                                        <Link
                                                                            to="javascript:void(0)"
                                                                            title="Add to Wishlist"
                                                                        >
                                                                            <i
                                                                                className="ti-heart"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="#"
                                                                            data-bs-toggle="modal"
                                                                            data-bs-target="#quick-view"
                                                                            title="Quick View"
                                                                        >
                                                                            <i
                                                                                className="ti-search"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>{" "}
                                                                        <Link
                                                                            to="compare.html"
                                                                            title="Compare"
                                                                        >
                                                                            <i
                                                                                className="ti-reload"
                                                                                aria-hidden="true"
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                </div>
                                                                <div className="product-detail">
                                                                    <div className="rating">
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                        <i className="fa fa-star" />{" "}
                                                                        <i className="fa fa-star" />
                                                                    </div>
                                                                    <Link to="product-page(no-sidebar).html">
                                                                        <h6>
                                                                            Slim
                                                                            Fit
                                                                            Cotton
                                                                            Shirt
                                                                        </h6>
                                                                    </Link>
                                                                    <p>
                                                                        Lorem
                                                                        Ipsum is
                                                                        simply
                                                                        dummy
                                                                        text of
                                                                        the
                                                                        printing
                                                                        and
                                                                        typesetting
                                                                        industry.
                                                                        Lorem
                                                                        Ipsum
                                                                        has been
                                                                        the
                                                                        industry's
                                                                        standard
                                                                        dummy
                                                                        text
                                                                        ever
                                                                        since
                                                                        the
                                                                        1500s,
                                                                        when an
                                                                        unknown
                                                                        printer
                                                                        took a
                                                                        galley
                                                                        of type
                                                                        and
                                                                        scrambled
                                                                        it to
                                                                        make a
                                                                        type
                                                                        specimen
                                                                        book
                                                                    </p>
                                                                    <h4>
                                                                        $500.00
                                                                    </h4>
                                                                    <ul className="color-variant">
                                                                        <li className="bg-light0" />
                                                                        <li className="bg-light1" />
                                                                        <li className="bg-light2" />
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="product-pagination">
                                                    <div className="theme-paggination-block">
                                                        <div className="container-fluid p-0">
                                                            <div className="row">
                                                                <div className="col-xl-6 col-md-6 col-sm-12">
                                                                    <nav aria-label="Page navigation">
                                                                        <ul className="pagination">
                                                                            <li className="page-item">
                                                                                <Link
                                                                                    className="page-link"
                                                                                    to="#"
                                                                                    aria-label="Previous"
                                                                                >
                                                                                    <span aria-hidden="true">
                                                                                        <i
                                                                                            className="fa fa-chevron-left"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    </span>{" "}
                                                                                    <span className="sr-only">
                                                                                        Previous
                                                                                    </span>
                                                                                </Link>
                                                                            </li>
                                                                            <li className="page-item active">
                                                                                <Link
                                                                                    className="page-link"
                                                                                    to="#"
                                                                                >
                                                                                    1
                                                                                </Link>
                                                                            </li>
                                                                            <li className="page-item">
                                                                                <Link
                                                                                    className="page-link"
                                                                                    to="#"
                                                                                >
                                                                                    2
                                                                                </Link>
                                                                            </li>
                                                                            <li className="page-item">
                                                                                <Link
                                                                                    className="page-link"
                                                                                    to="#"
                                                                                >
                                                                                    3
                                                                                </Link>
                                                                            </li>
                                                                            <li className="page-item">
                                                                                <Link
                                                                                    className="page-link"
                                                                                    to="#"
                                                                                    aria-label="Next"
                                                                                >
                                                                                    <span aria-hidden="true">
                                                                                        <i
                                                                                            className="fa fa-chevron-right"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    </span>{" "}
                                                                                    <span className="sr-only">
                                                                                        Next
                                                                                    </span>
                                                                                </Link>
                                                                            </li>
                                                                        </ul>
                                                                    </nav>
                                                                </div>
                                                                <div className="col-xl-6 col-md-6 col-sm-12">
                                                                    <div className="product-search-count-bottom">
                                                                        <h5>
                                                                            Showing
                                                                            Products
                                                                            1-24
                                                                            of
                                                                            10
                                                                            Result
                                                                        </h5>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default withRouter(Home);
