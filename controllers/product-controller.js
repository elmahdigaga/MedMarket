const productModel = require("../models/product-model");

const getProducts = async (req, res) => {
    const products = await productModel.find();

    if (products.length === 0) {
        return res.status(404).json({ message: "No products found" });
    }

    res.status(200).json({ products });
};

const getProductById = async (req, res) => {
    const { id } = req.params;

    const product = await productModel
        .findOne({ _id: id })
        .populate("categoryId");

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ product });
};

const postProduct = async (req, res) => {
    const { name, description, price, quantity, image, categoryId } = req.body;

    const product = await productModel.create({
        name,
        description,
        price,
        quantity,
        image,
        categoryId,
    });

    res.status(201).json({ product });
};

const patchProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, quantity, image, categoryId } = req.body;

    const product = await productModel.findOneAndUpdate(
        { _id: id },
        {
            name,
            description,
            price,
            quantity,
            image,
            categoryId,
        }
    );

    res.status(200).json({ product });
};

const deleteProduct = async (req, res) => {
    const { id } = req.params;

    const product = await productModel.findOneAndDelete({ _id: id });

    res.status(200).json({ product });
};

module.exports = {
    getProducts,
    getProductById,
    postProduct,
    patchProduct,
    deleteProduct,
};
