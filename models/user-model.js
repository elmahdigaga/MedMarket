const mongoose = require("mongoose");
const uuid = require("uuid/v4");

const { Schema } = mongoose;

const userSchema = new Schema(
    {
        firstName: {
            type: String,
            trim: true,
            minlength: 3,
            maxlength: 50,
            required: true,
        },
        lastName: {
            type: String,
            trim: true,
            minlength: 3,
            maxlength: 50,
            required: true,
        },
        email: {
            type: String,
            lowercase: true,
            required: true,
            unique: true,
            match: /\S+@\S+\.\S+/,
            index: true,
        },
        role: {
            type: Number,
            default: 0,
        },
        hash: String,
        salt: String,
    },
    { timestamps: true }
);

userSchema.virtual("password").set(function (password) {
    this._password = password;
    this.salt = uuid();
    this.hash = cryptPassword(password);
});
