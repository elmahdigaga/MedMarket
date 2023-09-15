const userModel = require("../models/user-model");

const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).send({ error: "No user found with this email" });
    }

    if (!user.authenticate()) {
        return res.status(401).send({ error: "Wrong password" });
    }
};

const register = async (req, res) => {
    const { firstName, lastName, email, location, password } = req.body;

    const user = await userModel.create({
        firstName,
        lastName,
        email,
        location,
        password,
    });

    res.status(201).send({ user });
};

const logout = async (req, res) => {
    const { id } = req.params;
};

module.exports = { login, register, logout };
