import React, { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";
import FilterBar from "../components/FilterBar";
import { useDispatch, useSelector } from "react-redux";
import { setCompanies } from "../features/companySlice";
import axios from "axios";

const CompanyList = () => {

    const dispatch = useDispatch();

    const companies = useSelector((state) => state.company.companies)

    const [filteredCompanies, setFilteredCompanies] = useState([])
    const fetchCompanies = async () => {

        try {
            const response = await axios.get("http://localhost:3000/api/companies")
            console.log(response.data);
            dispatch(setCompanies(response.data.companies))

            setFilteredCompanies(response.data.companies);

        } catch(error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchCompanies();
    }, [])

    return (
        <>
            <FilterBar
                companies={companies}
                setFilteredCompanies={setFilteredCompanies}
                fetchCompanies={fetchCompanies}/>

      
            <div className="px-16 flex flex-col gap-5">
                {(filteredCompanies.length > 0 ? filteredCompanies: companies).map((company) => (
                    <CompanyCard key={company._id} company={company} />
                ))}
            </div>

        </>
  );
};

export default CompanyList