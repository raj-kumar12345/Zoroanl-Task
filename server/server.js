require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const  companyRoutes = require("./routes/companies.route")
const reviewRoutes = require("./routes/reviews.route")
const cors = require("cors");
const path = require("path");


const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());


app.use("/uploads",express.static(path.join(__dirname, "uploads")))


connectDB();



app.use("/api/companies",companyRoutes)
app.use("/api/reviews", reviewRoutes);



const port = process.env.PORT;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})