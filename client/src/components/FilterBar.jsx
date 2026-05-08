import React, { useState } from "react";
import { MapPin, X, CalendarDays, Search } from "lucide-react";
import axios from "axios";

const FilterBar = ({companies,setFilteredCompanies,fetchCompanies,}) => {

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [errors, setErrors] = useState({});

  const [companyData, setCompanyData] = useState({
    companyName: "",
    companyLocation: "",
    companyRegisteredDate: "",
    companyCity: "",
    companyLogo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "companyLogo") {
      setCompanyData((prev) => ({
        ...prev,
        companyLogo: files[0],
      }));
    } else {
      setCompanyData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const validate = () => {
    let newErrors = {};

    if (!companyData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!companyData.companyLocation.trim()) {
      newErrors.companyLocation = "Location is required";
    }

    if (!companyData.companyCity.trim()) {
      newErrors.companyCity = "City is required";
    }

    if (!companyData.companyRegisteredDate) {
      newErrors.companyRegisteredDate = "Date is required";
    }

    if (!companyData.companyLogo) {
      newErrors.companyLogo = "Logo is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const getProcessedData = (data, searchValue, sortValue) => {
    let result = [...data];

    if (searchValue) {
      result = result.filter(
        (company) =>
          company.companyName.toLowerCase().includes(searchValue) ||
          company.companyLocation.toLowerCase().includes(searchValue)
      );
    }

    if (sortValue === "") {
      result.sort((a, b) =>
        a.companyName.localeCompare(b.companyName)
      );
    } else if (sortValue === "location") {
      result.sort((a, b) =>
        a.companyLocation.localeCompare(b.companyLocation)
      );
    } else if (sortValue === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortValue === "average") {
      result.sort(
        (a, b) => (b.averageRating || 0) - (a.averageRating || 0)
      );
    }

    return result;
  };

  const handleSearch = () => {
    const processed = getProcessedData(
      companies,
      search.toLowerCase(),
      sortBy
    );
    setFilteredCompanies(processed);
  };

  const handleSort = (value) => {
    setSortBy(value);

    const processed = getProcessedData(
      companies,
      search.toLowerCase(),
      value
    );
    setFilteredCompanies(processed);
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const formData = new FormData();

      const data = {
        companyName: companyData.companyName,
        companyLocation: companyData.companyLocation,
        companyRegisteredDate: companyData.companyRegisteredDate,
        companyCity: companyData.companyCity,
      };

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (companyData.companyLogo) {
        formData.append("companyLogo", companyData.companyLogo);
      }

      const response = await axios.post(
        "http://localhost:3000/api/companies/create",
        formData
      );

      console.log(response.data);

      await fetchCompanies();

      alert("Company Added Successfully");

      setCompanyData({
        companyName: "",
        companyLocation: "",
        companyRegisteredDate: "",
        companyCity: "",
        companyLogo: null,
      });

      setErrors({});
      setOpen(false);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="px-3 sm:px-6 md:px-12 lg:px-20 mt-6 md:mt-10">

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-around gap-4 mb-6 pb-4 border-b border-gray-300">

          <div className="flex flex-col px-8 sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5 w-full lg:w-auto">

            <div className="flex items-center gap-2 border rounded-md px-3 py-2 w-full sm:w-[260px] md:w-[350px]">
              <Search className="text-purple-600" size={18} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by company or location"
                className="flex-1 outline-none text-sm"/>
            </div>

            <button onClick={handleSearch}
              className="w-full sm:w-auto bg-gradient-to-br from-[#bb04ee] to-[#2f21d0] text-white px-4 py-2 rounded-md">Find Company</button>
          </div>

          <div className="flex flex-col px-8 sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5 w-full lg:w-auto">

            <button
              onClick={() => setOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-br from-[#bb04ee] to-[#2f21d0] text-white px-4 py-2 rounded-md"
            >
              + Add Company
            </button>

            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="w-full sm:w-auto border rounded-md px-3 py-2 text-sm outline-none"
            >
              <option value="">Name</option>
              <option value="rating">Rating</option>
              <option value="average">Average</option>
              <option value="location">Location</option>
            </select>
          </div>

        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-2">
          <div
            onClick={(e) => e.stopPropagation()} className="relative bg-white w-full max-w-md rounded-3xl px-8 py-8 shadow-xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 cursor-pointer"><X size={22} /></button>

            <h2 className="text-3xl font-semibold text-center mt-5 mb-8">Add Company</h2>

            <div className="space-y-2">

              <input
                name="companyName"
                value={companyData.companyName}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full border px-4 py-3 rounded-md"/>
              {errors.companyName && (<p className="text-red-500 text-sm">{errors.companyName}</p>)}

              <input
                name="companyLocation"
                value={companyData.companyLocation}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border px-4 py-3 rounded-md"/>
              {errors.companyLocation && (<p className="text-red-500 text-sm">{errors.companyLocation}</p>)}

              <input
                type="date"
                name="companyRegisteredDate"
                value={companyData.companyRegisteredDate}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-md"/>
              {errors.companyRegisteredDate && (<p className="text-red-500 text-sm">{errors.companyRegisteredDate}</p>)}

              <input
                name="companyCity"
                value={companyData.companyCity}
                onChange={handleChange}
                placeholder="City"
                className="w-full border px-4 py-3 rounded-md"/>
              {errors.companyCity && (<p className="text-red-500 text-sm">{errors.companyCity}</p>)}

              <input
                type="file"
                name="companyLogo"
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-md"/>
              {errors.companyLogo && (<p className="text-red-500 text-sm">{errors.companyLogo}</p>)}
            </div>

            <button onClick={handleSubmit}
              className="w-full mt-6 bg-gradient-to-br from-[#bb04ee] to-[#2f21d0] text-white py-3 rounded-md">Submit</button>

          </div>
        </div>
      )}
    </>
  );
};

export default FilterBar






