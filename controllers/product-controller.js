const productModel = require("../models/product-model");
const formidable = require("formidable");
const fs = require("fs");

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
        .populate("category");

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ product });
};

const postProduct = async (req, res) => {
    const form = formidable({});
    form.parse(req, (err, fields, files) => {
        if (err) {
            return res.status(400).json({ error: "Image not uploaded" });
        }

        const { name, description, price, quantity, category } = fields;
        let product = new productModel({
            name,
            description,
            price,
            quantity,
            category,
        });
        if (fields.image) {
            product.image.data = fs.readFileSync(files.image.path);
            product.image.contentType = files.image.type;
        }

        product.save((err, product) => {
            if (err) {
                return res.status(400).json({ error: "Product not created" });
            }

            res.status(201).json({ product });
        });
    });
};

const patchProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, quantity, image, category } = req.body;

    const product = await productModel.findOneAndUpdate(
        { _id: id },
        {
            name,
            description,
            price,
            quantity,
            image,
            category,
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
