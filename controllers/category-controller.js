const categoryModel = require("../models/category-model");

const getCategories = async (req, res) => {
    const categories = await categoryModel.find();

    if (categories.length === 0) {
        return res.status(404).json({ message: "No categories found" });
    }

    res.status(200).json({ categories });
};

const getCategoryById = async (req, res) => {
    const { id } = req.params;

    const category = await categoryModel.findOne({ _id: id });

    if (!category) {
        return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ category });
};

const postCategory = async (req, res) => {
    const { name, description } = req.body;

    const category = await categoryModel.create({
        name,
        description,
    });

    res.status(201).json({ category });
};

const patchCategory = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    const category = await categoryModel.findOneAndUpdate(
        { _id: id },
        {
            name,
            description,
        }
    );

    res.status(200).json({ category });
};

const deleteCategory = async (req, res) => {
    const { id } = req.params;

    const category = await categoryModel.findOneAndDelete({ _id: id });

    res.status(200).json({ category });
};

module.exports = {
    getCategories,
    getCategoryById,
    postCategory,
    patchCategory,
    deleteCategory,
};
