import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";

import Home from "./core/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Menu from "./core/Menu";

const Routes = () => {
    return (
        <BrowserRouter>
            <Menu></Menu>
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/login" exact component={Login} />
                <Route path="/register" exact component={Register} />
            </Switch>
        </BrowserRouter>
    );
};

export default Routes;
