const companiesModel = require("../models/Companies.model");
const reviewModel = require("../models/Reviewer.model");


const createCompaniesController = async (req, res) => {

    try {

        const { companyName, companyLocation,companyCity, companyRegisteredDate} = req.body;

        const companyLogo = req.file.filename;

        if ( !companyName || !companyLocation || !companyCity || !companyRegisteredDate || !companyLogo) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingCompany = await companiesModel.findOne({companyName })

        if (existingCompany) {
            return res.status(400).json({
                success: false,
                message: "Company Already exists",
            })
        }

        const newCompany = await companiesModel.create({
            companyName, companyLocation, companyCity,companyRegisteredDate, companyLogo
        });

        return res.status(201).json({
            success: true,
            message: "New Company Registered",
            company: newCompany
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}



const getAllCompaniesController = async (req, res) => {

    try {

        const companies = await companiesModel.find().sort({ createdAt: -1 });

        const companiesWithReviews = await Promise.all(

            companies.map(async (company) => {

            const reviews = await reviewModel.find({companyId: company._id})

            let averageRating = 0;

            if (reviews.length > 0) {

                const totalRating = reviews.reduce((acc, review) => acc + review.reviewerRating,0);
                averageRating = totalRating / reviews.length;
            }

        return {
            ...company._doc,
            reviews,
            averageRating: averageRating.toFixed(1),
            totalReviews: reviews.length,
        }
      })
    )

    return res.status(200).json({
        success: true,
        companies: companiesWithReviews,
    })

  } catch (error) {

    console.log(error);
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
    })
  }
}


const getSingleCompanyController = async (req, res) => {

    try {

        const { id } = req.params;

        const company = await companiesModel.findById(id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            })
        }

        const reviews = await reviewModel.find({companyId: id}).sort({createdAt: -1});

        let averageRating = 0;
        if (reviews.length > 0) {
            const totalRating = reviews.reduce((acc, review) => acc + review.reviewerRating,0);
            averageRating = totalRating / reviews.length;
        }

        return res.status(200).json({
            success: true,
            company: {
                ...company._doc,
                reviews,
                averageRating: averageRating.toFixed(1),
                totalReviews: reviews.length,
            },
        });

    } catch(error){
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


module.exports = { createCompaniesController, getAllCompaniesController,getSingleCompanyController}