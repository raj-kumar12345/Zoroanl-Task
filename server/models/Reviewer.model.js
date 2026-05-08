const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(

    {
        companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "companies",
            required: true,
        },
        reviewerName: {
            type: String,
            required: true,
            trim: true,
        },
        reviewerComment: {
            type: String,
            required: true,
            trim: true,
        },
        reviewerImage: {
            type: String,
            required: true,
        },
        reviewerRating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
    },

    {
        timestamps: true,
    }
)

const reviewModel = mongoose.model("reviews",reviewSchema)


module.exports = reviewModel