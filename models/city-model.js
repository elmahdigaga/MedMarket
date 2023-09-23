const mongoose = require("mongoose");
const { Schema } = mongoose;

const citySchema = new Schema({
    name: {
        type: String,
        required: true,
    },
});

const City = mongoose.model("City", categorySchema);

module.exports = City;
