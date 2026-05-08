const express = require("express")
const { createCompaniesController, getAllCompaniesController, getSingleCompanyController } = require("../controllers/companies.controller");
const upload = require('../service/multer.service')


const router = express.Router();


router.post("/create",upload.single("companyLogo"), createCompaniesController);

router.get("/",getAllCompaniesController)

router.get("/:id", getSingleCompanyController);




module.exports = router