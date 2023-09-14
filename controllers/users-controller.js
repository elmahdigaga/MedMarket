const getUsers = async (req, res) => {
    res.status(200).send({ message: "Get route" });
};

const getUserById = async (req, res) => {
    res.status(200).send({ message: `Get by id route` });
};

const postUser = async (req, res) => {
    res.status(201).send({ message: "Post route" });
};

const patchUser = async (req, res) => {
    res.status(200).send({ message: "Patch route" });
};

const deleteUser = async (req, res) => {
    res.status(200).send({ message: "Delete route" });
};

module.exports = { getUsers, getUserById, postUser, patchUser, deleteUser };
