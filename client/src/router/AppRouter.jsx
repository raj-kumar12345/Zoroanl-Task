import { createBrowserRouter, RouterProvider,} from "react-router"
import CompanyDetail from "../pages/CompanyDetail"
import CompanyList from "../pages/CompanyList"
import HomeLayout from "../Layout/HomeLayout"


const AppRouter = () => {

    const router = createBrowserRouter([
        {
            path: "/",
            element: <HomeLayout />,
            children: [
                {
                    path: "",
                    element: <CompanyList />,
                },
                {
                    path: "company/:id",
                    element: <CompanyDetail />,
                },
            ],
        },

    ])


  return <RouterProvider router={router}  />
}

export default AppRouter