import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./core/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Menu from "./core/Menu";

const App = () => {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path="/" exact element={<Home />} />
                <Route path="/login" exact element={<Login />} />
                <Route path="/register" exact element={<Register />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
