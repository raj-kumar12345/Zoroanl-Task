import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import { MapPin, Star, X, ChevronDown } from "lucide-react"

const CompanyDetail = () => {
  const { id } = useParams();

  const [company, setCompany] = useState(null);
  const [openReview, setOpenReview] = useState(false);
  const [sortBy, setSortBy] = useState("relevance")

  const [reviewData, setReviewData] = useState({
    reviewerName: "",
    reviewerSubject: "",
    reviewerComment: "",
    reviewerRating: 0,
    reviewerImage: null,
  });

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const companyResponse = await axios.get(`http://localhost:3000/api/companies/${id}`,)
        const reviewResponse = await axios.get(`http://localhost:3000/api/reviews/company/${id}`,);
        setCompany({
          ...companyResponse.data.company,
          reviews: reviewResponse.data.reviews,
        });
      } catch (error) {
        console.log(error);
      }
    };
    fetchCompany();
  }, [id]);

  const getSortedReviews = () => {
    if (!company?.reviews) return [];

    let sorted = [...company.reviews];

    switch (sortBy) {
      case "newest":
        return sorted.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
      case "oldest":
        return sorted.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );
      case "rating-high":
        return sorted.sort((a, b) => b.reviewerRating - a.reviewerRating);
      case "rating-low":
        return sorted.sort((a, b) => a.reviewerRating - b.reviewerRating);
      default: 
        return sorted;
    }
  };

  const sortedReviews = getSortedReviews();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "reviewerImage") {
      setReviewData((prev) => ({
        ...prev,
        reviewerImage: files[0],
      }));
    } else {
      setReviewData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleReviewSubmit = async () => {
    try {
      const formData = new FormData();
      const payload = {
        companyId: id,
        reviewerName: reviewData.reviewerName,
        reviewerSubject: reviewData.reviewerSubject,
        reviewerComment: reviewData.reviewerComment,
        reviewerRating: reviewData.reviewerRating,
      };

      Object.entries(payload).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (reviewData.reviewerImage) {
        formData.append("reviewerImage", reviewData.reviewerImage);
      }

      const response = await axios.post(
        "http://localhost:3000/api/reviews/create",
        formData,
      );

      setCompany((prev) => ({
        ...prev,
        reviews: [response.data.review, ...prev.reviews],
      }));

      setReviewData({
        reviewerName: "",
        reviewerSubject: "",
        reviewerComment: "",
        reviewerRating: 0,
        reviewerImage: null,
      });
      setOpenReview(false);
    } catch (error) {
      console.log(error);
    }
  };

  const totalReviews = company?.reviews?.length || 0;
  const averageRating =
    totalReviews > 0
      ? (
        company.reviews.reduce(
          (acc, review) => acc + review.reviewerRating,
          0,
        ) / totalReviews
      ).toFixed(1)
      : 0;

  if (!company) {
    return (
      <div className="flex justify-center items-center h-screen">
        Company Not Found
      </div>
    );
  }

  return (
    <>
      <div className="w-full min-h-screen bg-[#f5f5f5] p-3 md:p-5">
        <div className="bg-white rounded-md border border-gray-200 ">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between p-5 ">
            <div className="flex gap-5 ">

              <div className="w-24 h-24 rounded overflow-hidden flex-shrink-0">
                <img
                  src={`http://localhost:3000/uploads/${company.companyLogo}`}
                  alt={company.companyName}
                  className="w-full h-full object-cover"/>
              </div>



              <div>
                <h1 className="text-3xl font-semibold text-black">{company.companyName}</h1>

                <div className="flex items-center gap-2 mt-2 text-gray-500">
                  <MapPin size={15} />
                  <p className="text-[15px]">{company.companyLocation}</p>
                </div>

                <div className="flex items-center gap-3 mt-5">
                  <span className="text-3xl font-semibold text-black">{averageRating}</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, index) => {
                      const rating = averageRating;
                      const fullStars = Math.floor(rating);
                      const hasHalfStar = rating % 1 !== 0;
                      return (
                        <div key={index} className="relative w-[18px] h-[18px]">
                          <Star size={18} className="text-gray-300" />
                          {index < fullStars && (
                            <Star
                              size={18}
                              className="text-yellow-400 absolute top-0 left-0"
                              fill="currentColor"/>)}

                          {index === fullStars && hasHalfStar && (
                            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
                              <Star
                                size={18}
                                className="text-yellow-400"
                                fill="currentColor"/>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <span className="text-xl font-medium text-black">{totalReviews} Reviews</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end mt-5 lg:mt-0">
              <p className="text-sm text-gray-400 mb-8">
                Founded on{" "}
                {new Date(company.companyRegisteredDate).toLocaleDateString(
                  "en-GB",
                )}
              </p>
              <button
                onClick={() => setOpenReview(true)}
                className="bg-gradient-to-br from-[#bb04ee] to-[#2f21d0] hover:opacity-90 text-white px-8 py-3 rounded-md font-semibold transition"
              >
                + Add Review
              </button>
            </div>
          </div>


          <div className="border-t border-gray-200" />

          <div className="px-5 pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-gray-400 text-lg">Result Found: {company.reviews?.length || 0}</div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block w-full p-2.5 pr-10 outline-none cursor-pointer">
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="rating-high">Highest Rating</option>
                  <option value="rating-low">Lowest Rating</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none"><ChevronDown size={16} className="text-gray-400" /></div>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-14 flex flex-col">
            {sortedReviews.map((review) => (
              <div
                key={review._id}
                className="flex justify-between gap-5 shadow-sm p-4 rounded-lg"
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <img
                      src={`http://localhost:3000/uploads/${review.reviewerImage}`}
                      alt={review.reviewerName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-black">
                      {review.reviewerName}
                    </h2>
                    <p className="text-purple-600 text-sm mt-1">
                      {review.reviewerSubject}
                    </p>
                    <p className="text-gray-400 mt-1 text-[15px]">
                      {new Date(review.createdAt).toLocaleDateString("en-GB")},
                      {new Date(review.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    <p className="mt-4 text-[17px] leading-9 text-gray-700 max-w-4xl">
                      {review.reviewerComment}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-1 text-yellow-400">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      fill="currentColor"
                      size={20}
                      className={index < review.reviewerRating? "text-yellow-400": "text-gray-300"}/>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {openReview && (
        <div
          onClick={() => setOpenReview(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50 px-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-lg rounded-2xl px-6 py-6 shadow-xl overflow-hidden"
          >
            <div className="absolute top-0 left-0">
              <div className="w-20 h-20 bg-gradient-to-br from-[#d400ff] to-[#2f21d0] rounded-br-full"></div>
            </div>
            <div className="absolute top-0 left-10 w-16 h-16 bg-purple-200 rounded-full opacity-50"></div>
            <button
              onClick={() => setOpenReview(false)}
              className="absolute top-4 right-4 cursor-pointer"
            >
              <X size={20} />
            </button>
            <h2 className="text-2xl font-semibold text-center mt-6 mb-6">
              Add Review
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-500 text-sm">Full Name</label>
                <input
                  type="text"
                  name="reviewerName"
                  value={reviewData.reviewerName}
                  onChange={handleChange}
                  placeholder="Enter"
                  className="w-full border rounded-md px-4 py-3 mt-1 outline-none text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">Subject</label>
                <input
                  type="text"
                  name="reviewerSubject"
                  value={reviewData.reviewerSubject}
                  onChange={handleChange}
                  placeholder="Enter"
                  className="w-full border rounded-md px-4 py-3 mt-1 outline-none text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm"> Upload Image</label>
                <input
                  type="file"
                  name="reviewerImage"
                  onChange={handleChange}
                  className="w-full border rounded-md px-4 py-3 mt-1 outline-none text-sm"
                />
              </div>
              <div>
                <label className="text-gray-500 text-sm">
                  Enter your Review
                </label>
                <textarea
                  rows={3}
                  name="reviewerComment"
                  value={reviewData.reviewerComment}
                  onChange={handleChange}
                  placeholder="Description"
                  className="w-full border rounded-md px-4 py-3 mt-1 outline-none resize-none text-sm"
                />
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-3">Rating</h2>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={34}
                        fill="currentColor"
                        onClick={() =>
                          setReviewData((prev) => ({
                            ...prev,
                            reviewerRating: star,
                          }))
                        }
                        className={`cursor-pointer transition ${star <= reviewData.reviewerRating ? "text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm">Satisfied</p>
                </div>
              </div>
              <div className="flex justify-center pt-3">
                <button
                  onClick={handleReviewSubmit}
                  className="bg-gradient-to-br from-[#bb04ee] to-[#2f21d0] text-white px-10 py-2.5 rounded-md shadow-md hover:opacity-90 transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CompanyDetail


