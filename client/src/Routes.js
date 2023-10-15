import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";

import Menu from "./core/Menu";
import Home from "./core/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Profile from "./user/Profile";
import BackToTop from "./core/BackToTop";

const Routes = () => {
    return (
        <BrowserRouter>
            <Menu />
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/login" exact component={Login} />
                <Route path="/register" exact component={Register} />
                <Route path="/profile" exact component={Profile} />
            </Switch>
            <BackToTop />
        </BrowserRouter>
    );
};

export default Routes;
