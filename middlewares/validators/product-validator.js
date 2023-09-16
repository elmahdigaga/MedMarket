const Joi = require("../../utils/joi");

const productSchema = Joi.object({
    name: Joi.string().max(30).required().escapeHTML(),
    description: Joi.string().max(30).required().escapeHTML(),
    price: Joi.number().required(),
    quantity: Joi.number().required(),
    image: Joi.string().required().escapeHTML(),
});

function productValidator(req, res, next) {
    const { name, description, price, quantity, image } = req.body;

    const { error } = productSchema.validate({
        name,
        description,
        price,
        quantity,
        image,
    });
    if (error) {
        return res.status(400).json({ error: error.message });
    }

    next();
}

module.exports = { productValidator };
