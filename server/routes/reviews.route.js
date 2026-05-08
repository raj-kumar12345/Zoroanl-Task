const express = require("express");
const { createReviewController, getCompanyReviewsController } = require("../controllers/review.controller");
const upload = require("../service/multer.service");


const router = express.Router();


router.post("/create",upload.single("reviewerImage"),createReviewController);

router.get( "/company/:companyId",getCompanyReviewsController);


module.exports = router