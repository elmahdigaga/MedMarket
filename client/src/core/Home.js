import React from "react";

const Home = () => {
    return (
        <div className="body">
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
                                                    src="/design/img/products/product-grey-1.jpg"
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
                                                    src="/design/img/products/product-grey-7.jpg"
                                                />
                                                <img
                                                    alt=""
                                                    className="img-fluid"
                                                    src="/design/img/products/product-grey-7-2.jpg"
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
                                                    src="/design/img/products/product-grey-2.jpg"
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
                                                    src="/design/img/products/product-grey-3.jpg"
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
                                                    src="/design/img/products/product-grey-4.jpg"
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
                                                    src="/design/img/products/product-grey-5.jpg"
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
                                                    src="/design/img/products/product-grey-6.jpg"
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
                                                    src="/design/img/products/product-grey-8.jpg"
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
