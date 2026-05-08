
const mongoose = require("mongoose");

const companiesSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        companyLocation: {
            type: String,
            required: true,
            trim: true
        },
        companyCity: {
            type: String,
            required: true,
            trim: true
        },
        companyRegisteredDate: {
            type: Date,
            required: true,
            trim: true
        },
        companyLogo: {
            type: String,
            required: true,
            trim: true
        },
    },
    {
        timestamps: true
    }
)

const companiesModel = mongoose.model("companies",companiesSchema);

module.exports = companiesModel