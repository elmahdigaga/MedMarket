const get = async (req, res) => {
    res.status(200).send({ message: "/api/users" });
};

const getById = async (req, res) => {
    res.status(200).send({ message: `/api/users/${req.params.id}` });
};

module.exports = { get, getById };
