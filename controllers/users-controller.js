const userModel = require("../models/user-model");

const getUsers = async (req, res) => {
    const users = await userModel.find();

    if (users.length === 0) {
        return res.status(404).send({ message: "No users found" });
    }

    res.status(200).send({ users });
};

const getUserById = async (req, res) => {
    const { id } = req.params;

    const user = await userModel.findOne({ _id: id });

    res.status(200).send({ user });
};

const postUser = async (req, res) => {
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

const patchUser = async (req, res) => {
    res.status(200).send({ message: "Patch route" });
};

const deleteUser = async (req, res) => {
    res.status(200).send({ message: "Delete route" });
};

module.exports = { getUsers, getUserById, postUser, patchUser, deleteUser };
