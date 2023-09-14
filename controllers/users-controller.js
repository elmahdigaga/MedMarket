const getUsers = async (req, res) => {
    res.status(200).send({ message: "/api/users" });
};

const getUserById = async (req, res) => {
    res.status(200).send({ message: `/api/users/${req.params.id}` });
};

module.exports = { getUsers, getUserById };
