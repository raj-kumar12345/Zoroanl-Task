const reviewModel = require("../models/Reviewer.model");


const createReviewController = async (req, res) => {

    try {
        const { companyId,  reviewerName,reviewerComment,reviewerRating,} = req.body

        const reviewerImage = req.file.filename;
        
        if ( !companyId || !reviewerName || !reviewerComment || !reviewerRating || !reviewerImage) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            })
        }

        const newReview = await reviewModel.create({
            companyId, reviewerName,reviewerComment, reviewerImage, reviewerRating,
        })

        return res.status(201).json({
            success: true,
            message: "Review added successfully",
            review: newReview,
        })

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
};




const getCompanyReviewsController = async (req, res) => {

    try {

        const { companyId } = req.params;

        const reviews = await reviewModel.find({companyId,});
        return res.status(200).json({
            success: true,
            reviews,
        });

    }catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
  }
};


module.exports = { createReviewController,  getCompanyReviewsController }