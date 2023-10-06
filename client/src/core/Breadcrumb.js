import React from "react";
import { Link, withRouter } from "react-router-dom";

const Breadcrumb = (props) => {
    const { title, currentPath } = props;

    return (
        <>
            {/* breadcrumb start */}
            <div className="breadcrumb-section">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-6">
                            <div className="page-title">
                                <h2>{title}</h2>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <nav
                                aria-label="breadcrumb"
                                className="theme-breadcrumb"
                            >
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link href="/">Home</Link>
                                    </li>
                                    <li className="breadcrumb-item active">
                                        {currentPath}
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
            {/* breadcrumb End */}
        </>
    );
};

export default withRouter(Breadcrumb);
