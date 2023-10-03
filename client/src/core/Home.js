import React from "react";
import { Link, withRouter } from "react-router-dom";

const Home = () => {
    return (
        <div role="main" className="main shop pt-4">
            <div className="container">
                <div className="masonry-loader masonry-loader-loaded">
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-1.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            electronics
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Photo Camera
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image product-thumb-info-image-effect">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-7.jpg"
                                            />
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-7-2.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            accessories
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Porto Headphone
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-2.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            sports
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Golf Bag
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <div className="countdown-offer-wrapper">
                                        <div
                                            className="text-color-light negative-ls-05 text-2"
                                            data-plugin-countdown=""
                                            data-plugin-options="{'textDay': 'DAYS', 'textHour': 'HRS', 'textMin': 'MIN', 'textSec': 'SEC', 'date': '2024/01/01 12:00:00', 'numberClass': 'text-color-light', 'wrapperClass': 'text-color-light', 'insertHTMLbefore': '<span>OFFER ENDS IN </span>', 'textDay': 'DAYS', 'textHour': ':', 'textMin': ':', 'textSec': '', 'uppercase': true}"
                                        />
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-3.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            sports
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Workout
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-4.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            accessories
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Luxury Bag
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-5.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            accessories
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Styled Bag
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-6.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            hat
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Blue Hat
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                        <Link
                                            to="shop-cart.html"
                                            className="text-decoration-none addtocart-btn"
                                            title="Add to Cart"
                                        >
                                            <i className="icons icon-bag" />
                                        </Link>
                                    </div>
                                    <Link
                                        to="ajax/shop-product-quick-view.html"
                                        className="quick-view text-uppercase font-weight-semibold text-2"
                                    >
                                        QUICK VIEW
                                    </Link>
                                    <Link to="shop-product-sidebar-left.html">
                                        <div className="product-thumb-info-image">
                                            <img
                                                alt=""
                                                className="img-fluid"
                                                src="img/products/product-grey-8.jpg"
                                            />
                                        </div>
                                    </Link>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Link
                                            to="#"
                                            className="d-block text-uppercase text-decoration-none text-color-default text-color-hover-primary line-height-1 text-0 mb-1"
                                        >
                                            accessories
                                        </Link>
                                        <h3 className="text-3-5 font-weight-medium font-alternative text-transform-none line-height-3 mb-0">
                                            <Link
                                                to="shop-product-sidebar-right.html"
                                                className="text-color-dark text-color-hover-primary"
                                            >
                                                Adventurer Bag
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link
                                        to="#"
                                        className="text-decoration-none text-color-default text-color-hover-dark text-4"
                                    >
                                        <i className="far fa-heart" />
                                    </Link>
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
                                    <Link className="page-link" to="#">
                                        <i className="fas fa-angle-left" />
                                    </Link>
                                </li>
                                <li className="page-item active">
                                    <Link className="page-link" to="#">
                                        1
                                    </Link>
                                </li>
                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        2
                                    </Link>
                                </li>
                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        3
                                    </Link>
                                </li>
                                <li className="page-item">
                                    <Link className="page-link" to="#">
                                        <i className="fas fa-angle-right" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default withRouter(Home);
