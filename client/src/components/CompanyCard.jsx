import { MapPin, Star } from "lucide-react";
import { Link } from "react-router";

const CompanyCard = ({ company }) => {

    
    const totalReviews = company.reviews?.length || 0;

    const averageRating = totalReviews > 0 ? ( company.reviews.reduce((acc, review) => acc + review.reviewerRating,0) / totalReviews).toFixed(1): 0;


  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 px-15 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-6 hover:shadow-md transition">


      <div className="flex gap-5">

        <div className="w-28 h-28 rounded-md overflow-hidden flex-shrink-0">
          <img
            src={`http://localhost:3000/uploads/${company.companyLogo}`}
            alt={company.companyName}
            className="w-full h-full object-cover"/>
        </div>


        <div className="flex flex-col justify-center">

          <h2 className="text-3xl font-semibold text-black">{company.companyName}</h2>

          <div className="flex items-center gap-2 mt-2 text-gray-500 text-base">
            <MapPin size={16} />
            <p>{company.companyLocation}</p>
          </div>

          <p className="mt-2 text-gray-500">{company.companyCity}</p>


          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-semibold">{averageRating}</span>


            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
              const isFull = star <= Math.floor(averageRating);
              const isHalf = star === Math.ceil(averageRating) && averageRating % 1 !== 0;

                return (
                  <div key={star} className="relative">
                    <Star
                    size={18}
                    fill="currentColor"
                    className="text-gray-300"/>

                  <div className="absolute inset-0 overflow-hidden text-yellow-400"
                      style={{ width: isFull ? "100%" : isHalf ? "50%" : "0%" }}>
                    <Star size={18} fill="currentColor" />
                  </div>
                </div> )})}
          </div>
            <span className="text-lg font-medium text-black">{totalReviews} Reviews</span>

          </div>
        </div>
      </div>


      <div className="flex flex-col items-end justify-between h-full">

        <p className="text-sm text-gray-400">Founded on{new Date(company.companyRegisteredDate).toLocaleDateString()}</p>


        <Link to={`/company/${company._id}`}>
          <button className="mt-6 bg-[#333333] hover:bg-black text-white px-6 py-3 rounded-lg text-base font-medium transition">Detail Review</button>
        </Link>

      </div>
    </div>
  );
};

export default CompanyCard
