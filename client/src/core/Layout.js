import React from "react";

const Layout = ({ title, description, className, children }) => {
    return (
        <div className="jumbotron">
            <h2 className="display-4">{title}</h2>
            <p className="lead">{description}</p>
            <hr className="my-4" />
            <div className={className}>{children}</div>
        </div>
    );
};

export default Layout;
